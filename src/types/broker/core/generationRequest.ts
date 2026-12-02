import {
  AIGenerationRequestAudioConfiguration,
  AIGenerationRequestImageAdapter,
  AIGenerationRequestImageOutputSpec,
  AIGenerationRequestModality,
  AIGenerationRequestPromptInput,
  AIGenerationRequestResponseSchema,
  AIGenerationRequestTextConfiguration,
  AIGenerationRequestTextInput,
} from "../../models";

export interface BrokerCoreGenerationRequestInitPayload<
  M extends AIGenerationRequestModality = AIGenerationRequestModality,
> {
  generationRequest: CoreGenerationRequest<M>;
}

interface GenerationPayloadByModality {
  [AIGenerationRequestModality.text]: AIGenerationRequestTextInput &
    AIGenerationRequestTextConfiguration;
  [AIGenerationRequestModality.image]: AIGenerationRequestPromptInput & {
    adapter: AIGenerationRequestImageAdapter;
    outputSpec?: AIGenerationRequestImageOutputSpec;
  };
  [AIGenerationRequestModality.audio]: AIGenerationRequestAudioConfiguration;
}

export type CoreGenerationRequest<
  M extends AIGenerationRequestModality = AIGenerationRequestModality,
> = {
  [K in M]: {
    requestID: string;
    metadata?: Record<string, unknown>;
    modality: K;
    responseSchema?: AIGenerationRequestResponseSchema;
    temperature?: number;
  } & GenerationPayloadByModality[K];
}[M];
