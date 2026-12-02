import {
  AIGenerationRequestAdapter as Adapter,
  AIGenerationRequestAudioVoice as Voice,
  AIGenerationRequestModality as Modality,
  CoreGenerationRequest,
} from "../src/types";

declare function accept(request: CoreGenerationRequest): void;

const audio = { requestID: "episode", modality: Modality.audio } as const;
const dialogue = {
  ...audio,
  adapter: Adapter.openrouterGoogleGemini38FlashTTS,
  turns: [
    { voice: Voice.charon, text: "Welcome!", instructions: "Bright timbre." },
    { voice: Voice.algenib, text: "Thank you." },
  ],
} satisfies CoreGenerationRequest;

accept({ ...dialogue, outputSpec: { instructions: "Language: English." } });
accept({
  ...audio,
  adapter: Adapter.openrouterXAIGrokVoiceTTS10,
  requestPrompt: "Hello",
});

// @ts-expect-error Dialogue is supported by Gemini 3.8.
accept({ ...dialogue, adapter: Adapter.openrouterGoogleGemini31FlashTTSPreview });
// @ts-expect-error Each turn supplies its own voice.
accept({ ...dialogue, outputSpec: { voice: Voice.charon } });
// @ts-expect-error Dialogue recordings are delivered as MP3 or WAV.
accept({ ...dialogue, outputSpec: { responseFormat: "pcm" } });
// @ts-expect-error A request has one form of input.
accept({ ...dialogue, requestPrompt: "Hello" });
// @ts-expect-error Dialogue turns are specific to audio.
accept({ ...dialogue, modality: Modality.text, messages: [{ role: "user", content: "Hello" }] });
