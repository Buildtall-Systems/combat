const TIA_CLOCK = 31440;

// Polynomial counter sequences (precomputed LFSRs)
const POLY4 = [1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0];
const POLY5 = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 1];

// Div31: 18 samples high, 13 samples low (asymmetric duty)
const DIV31 = new Array(31);
for (let i = 0; i < 31; i++) DIV31[i] = i < 18 ? 1 : 0;

class TiaProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.channels = [
            {
                audc: 0,
                audf: 0,
                audv: 0,
                freqCounter: 0,
                poly4Idx: 0,
                poly5Idx: 0,
                poly9: 0x1ff,
                div31Idx: 0,
                output: 0,
            },
            {
                audc: 0,
                audf: 0,
                audv: 0,
                freqCounter: 0,
                poly4Idx: 0,
                poly5Idx: 0,
                poly9: 0x1ff,
                div31Idx: 0,
                output: 0,
            },
        ];
        this.tiaSamplesPerOutputSample = TIA_CLOCK / sampleRate;
        this.tiaAccum = 0;

        this.port.onmessage = (e) => {
            const { channel, audc, audf, audv } = e.data;
            if (channel >= 0 && channel < 2) {
                const ch = this.channels[channel];
                if (audc !== undefined) ch.audc = audc;
                if (audf !== undefined) ch.audf = audf;
                if (audv !== undefined) ch.audv = audv;
            }
        };
    }

    advancePoly9(ch) {
        const bit0 = ch.poly9 & 1;
        const bit4 = (ch.poly9 >> 4) & 1;
        const feedback = bit0 ^ bit4;
        ch.poly9 = (ch.poly9 >> 1) | (feedback << 8);
        return bit0;
    }

    clockChannel(ch) {
        ch.freqCounter++;
        if (ch.freqCounter <= ch.audf) return;
        ch.freqCounter = 0;

        const audc = ch.audc & 0x0f;
        let out = 0;

        switch (audc) {
            case 0x00: // silence
                out = 0;
                break;
            case 0x01: // Poly4
                out = POLY4[ch.poly4Idx];
                ch.poly4Idx = (ch.poly4Idx + 1) % 15;
                break;
            case 0x02: // Div31 -> Poly4
                if (DIV31[ch.div31Idx]) {
                    out = POLY4[ch.poly4Idx];
                    ch.poly4Idx = (ch.poly4Idx + 1) % 15;
                }
                ch.div31Idx = (ch.div31Idx + 1) % 31;
                break;
            case 0x03: // Poly5 -> Poly4
                if (POLY5[ch.poly5Idx]) {
                    out = POLY4[ch.poly4Idx];
                    ch.poly4Idx = (ch.poly4Idx + 1) % 15;
                }
                ch.poly5Idx = (ch.poly5Idx + 1) % 31;
                break;
            case 0x04: // Div2 (pure tone)
            case 0x05: // Div2 (pure tone)
                ch.output = ch.output ? 0 : 1;
                out = ch.output;
                break;
            case 0x06: // Div31 only
            case 0x0a: // Div31 only
                out = DIV31[ch.div31Idx];
                ch.div31Idx = (ch.div31Idx + 1) % 31;
                break;
            case 0x07: // Poly5 -> Div2
            case 0x09: // Poly5 -> Div2
                if (POLY5[ch.poly5Idx]) {
                    ch.output = ch.output ? 0 : 1;
                }
                ch.poly5Idx = (ch.poly5Idx + 1) % 31;
                out = ch.output;
                break;
            case 0x08: // Poly9 (white noise)
                out = this.advancePoly9(ch);
                break;
            case 0x0c: // Div6 (pure tone)
            case 0x0d: // Div6 (pure tone)
                ch.div31Idx = (ch.div31Idx + 1) % 3;
                if (ch.div31Idx === 0) ch.output = ch.output ? 0 : 1;
                out = ch.output;
                break;
            case 0x0e: // Div93
                out = DIV31[ch.div31Idx];
                ch.div31Idx = (ch.div31Idx + 1) % 31;
                if (ch.div31Idx === 0) {
                    ch.output = ch.output ? 0 : 1;
                }
                out = out & ch.output;
                break;
            case 0x0f: // Poly5 -> Div6
                if (POLY5[ch.poly5Idx]) {
                    ch.div31Idx = (ch.div31Idx + 1) % 3;
                    if (ch.div31Idx === 0) ch.output = ch.output ? 0 : 1;
                }
                ch.poly5Idx = (ch.poly5Idx + 1) % 31;
                out = ch.output;
                break;
            default:
                out = 0;
        }

        ch.output = out;
    }

    process(_inputs, outputs) {
        const output = outputs[0];
        if (!output || output.length === 0) return true;
        const outChannel = output[0];

        for (let i = 0; i < outChannel.length; i++) {
            this.tiaAccum += this.tiaSamplesPerOutputSample;
            while (this.tiaAccum >= 1) {
                for (const ch of this.channels) {
                    this.clockChannel(ch);
                }
                this.tiaAccum -= 1;
            }

            let sample = 0;
            for (const ch of this.channels) {
                sample += ch.output * (ch.audv / 15);
            }
            outChannel[i] = (sample / 2) * 0.3;
        }

        return true;
    }
}

registerProcessor("tia-processor", TiaProcessor);
