/* tslint:disable */
/* eslint-disable */
// @ts-nocheck
//
// THIS IS A GENERATED FILE
// DO NOT MODIFY IT! YOUR CHANGES WILL BE LOST
import {
  GrpcMessage,
  RecursivePartial,
  ToProtobufJSONOptions,
  uint8ArrayToBase64
} from '@ngx-grpc/common';
import { BinaryReader, BinaryWriter, ByteSource } from 'google-protobuf';
import * as googleProtobuf000 from '@ngx-grpc/well-known-types';
import * as googleProtobuf001 from '@ngx-grpc/well-known-types';
export enum Decoding {
  DEFAULT = 0,
  GREEDY = 1,
  BEAM_SEARCH_WITH_LM = 2,
  BEAM_SEARCH = 3
}
export enum InferenceBackend {
  INFERENCE_BACKEND_UNKNOWN = 0,
  INFERENCE_BACKEND_PYTORCH = 1,
  INFERENCE_BACKEND_FLAX = 2,
  INFERENCE_BACKEND_CLOUD_SERVICE_AMAZON = 3,
  INFERENCE_BACKEND_CLOUD_SERVICE_DEEPGRAM = 4,
  INFERENCE_BACKEND_CLOUD_SERVICE_GOOGLE = 5,
  INFERENCE_BACKEND_CLOUD_SERVICE_MICROSOFT = 6
}
export enum ServiceTier {
  SERVICE_TIER_UNSPECIFIED = 0,
  SERVICE_TIER_AUTO = 1,
  SERVICE_TIER_DEFAULT = 2,
  SERVICE_TIER_FLEX = 3,
  SERVICE_TIER_SCALE = 4,
  SERVICE_TIER_PRIORITY = 5
}
export enum Verbosity {
  VERBOSITY_UNSPECIFIED = 0,
  VERBOSITY_LOW = 1,
  VERBOSITY_MEDIUM = 2,
  VERBOSITY_HIGH = 3
}
export enum ReasoningEffort {
  REASONING_EFFORT_UNSPECIFIED = 0,
  REASONING_EFFORT_MINIMAL = 1,
  REASONING_EFFORT_LOW = 2,
  REASONING_EFFORT_MEDIUM = 3,
  REASONING_EFFORT_HIGH = 4
}
export enum VadMethod {
  VAD_METHOD_UNSPECIFIED = 0,
  VAD_METHOD_PYANNOTE = 1,
  VAD_METHOD_SILERO = 2
}
export enum TsdMethod {
  TSD_METHOD_UNSPECIFIED = 0,
  TSD_METHOD_NONE = 1,
  TSD_METHOD_PYANNOTE = 2,
  TSD_METHOD_WESPEAKER = 3
}
/**
 * Message implementation for ondewo.s2t.TranscribeRequestConfig
 */
export class TranscribeRequestConfig implements GrpcMessage {
  static id = 'ondewo.s2t.TranscribeRequestConfig';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TranscribeRequestConfig();
    TranscribeRequestConfig.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TranscribeRequestConfig) {
    _instance.s2tPipelineId = _instance.s2tPipelineId || '';
    _instance.decoding = _instance.decoding || 0;

    _instance.s2tServiceConfig = _instance.s2tServiceConfig || undefined;
    _instance.s2tCloudProviderConfig =
      _instance.s2tCloudProviderConfig || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TranscribeRequestConfig,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.s2tPipelineId = _reader.readString();
          break;
        case 2:
          _instance.decoding = _reader.readEnum();
          break;
        case 3:
          _instance.languageModelName = _reader.readString();
          break;
        case 4:
          _instance.postProcessing = new PostProcessingOptions();
          _reader.readMessage(
            _instance.postProcessing,
            PostProcessingOptions.deserializeBinaryFromReader
          );
          break;
        case 5:
          _instance.utteranceDetection = new UtteranceDetectionOptions();
          _reader.readMessage(
            _instance.utteranceDetection,
            UtteranceDetectionOptions.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.pyannote = new Pyannote();
          _reader.readMessage(
            _instance.pyannote,
            Pyannote.deserializeBinaryFromReader
          );
          break;
        case 13:
          _instance.silero = new Silero();
          _reader.readMessage(
            _instance.silero,
            Silero.deserializeBinaryFromReader
          );
          break;
        case 8:
          _instance.returnOptions = new TranscriptionReturnOptions();
          _reader.readMessage(
            _instance.returnOptions,
            TranscriptionReturnOptions.deserializeBinaryFromReader
          );
          break;
        case 9:
          _instance.language = _reader.readString();
          break;
        case 10:
          _instance.task = _reader.readString();
          break;
        case 11:
          _instance.s2tServiceConfig = new googleProtobuf001.Struct();
          _reader.readMessage(
            _instance.s2tServiceConfig,
            googleProtobuf001.Struct.deserializeBinaryFromReader
          );
          break;
        case 12:
          _instance.s2tCloudProviderConfig = new S2tCloudProviderConfig();
          _reader.readMessage(
            _instance.s2tCloudProviderConfig,
            S2tCloudProviderConfig.deserializeBinaryFromReader
          );
          break;
        case 20:
          _instance.acousticModelLookahead = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    TranscribeRequestConfig.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TranscribeRequestConfig,
    _writer: BinaryWriter
  ) {
    if (_instance.s2tPipelineId) {
      _writer.writeString(1, _instance.s2tPipelineId);
    }
    if (_instance.decoding) {
      _writer.writeEnum(2, _instance.decoding);
    }
    if (_instance.languageModelName || _instance.languageModelName === '') {
      _writer.writeString(3, _instance.languageModelName);
    }
    if (_instance.postProcessing) {
      _writer.writeMessage(
        4,
        _instance.postProcessing as any,
        PostProcessingOptions.serializeBinaryToWriter
      );
    }
    if (_instance.utteranceDetection) {
      _writer.writeMessage(
        5,
        _instance.utteranceDetection as any,
        UtteranceDetectionOptions.serializeBinaryToWriter
      );
    }
    if (_instance.pyannote) {
      _writer.writeMessage(
        6,
        _instance.pyannote as any,
        Pyannote.serializeBinaryToWriter
      );
    }
    if (_instance.silero) {
      _writer.writeMessage(
        13,
        _instance.silero as any,
        Silero.serializeBinaryToWriter
      );
    }
    if (_instance.returnOptions) {
      _writer.writeMessage(
        8,
        _instance.returnOptions as any,
        TranscriptionReturnOptions.serializeBinaryToWriter
      );
    }
    if (_instance.language !== undefined && _instance.language !== null) {
      _writer.writeString(9, _instance.language);
    }
    if (_instance.task !== undefined && _instance.task !== null) {
      _writer.writeString(10, _instance.task);
    }
    if (_instance.s2tServiceConfig) {
      _writer.writeMessage(
        11,
        _instance.s2tServiceConfig as any,
        googleProtobuf001.Struct.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudProviderConfig) {
      _writer.writeMessage(
        12,
        _instance.s2tCloudProviderConfig as any,
        S2tCloudProviderConfig.serializeBinaryToWriter
      );
    }
    if (
      _instance.acousticModelLookahead !== undefined &&
      _instance.acousticModelLookahead !== null
    ) {
      _writer.writeInt64String(20, _instance.acousticModelLookahead);
    }
  }

  private _s2tPipelineId: string;
  private _decoding: Decoding;
  private _languageModelName: string;
  private _postProcessing?: PostProcessingOptions;
  private _utteranceDetection?: UtteranceDetectionOptions;
  private _pyannote?: Pyannote;
  private _silero?: Silero;
  private _returnOptions?: TranscriptionReturnOptions;
  private _language: string;
  private _task: string;
  private _s2tServiceConfig?: googleProtobuf001.Struct;
  private _s2tCloudProviderConfig?: S2tCloudProviderConfig;
  private _acousticModelLookahead: string;

  private _oneofLanguageModelName: TranscribeRequestConfig.OneofLanguageModelNameCase =
    TranscribeRequestConfig.OneofLanguageModelNameCase.none;
  private _oneofPostProcessing: TranscribeRequestConfig.OneofPostProcessingCase =
    TranscribeRequestConfig.OneofPostProcessingCase.none;
  private _oneofUtteranceDetection: TranscribeRequestConfig.OneofUtteranceDetectionCase =
    TranscribeRequestConfig.OneofUtteranceDetectionCase.none;
  private _voiceActivityDetection: TranscribeRequestConfig.VoiceActivityDetectionCase =
    TranscribeRequestConfig.VoiceActivityDetectionCase.none;
  private _oneofReturnOptions: TranscribeRequestConfig.OneofReturnOptionsCase =
    TranscribeRequestConfig.OneofReturnOptionsCase.none;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TranscribeRequestConfig to deeply clone from
   */
  constructor(_value?: RecursivePartial<TranscribeRequestConfig.AsObject>) {
    _value = _value || {};
    this.s2tPipelineId = _value.s2tPipelineId;
    this.decoding = _value.decoding;
    this.languageModelName = _value.languageModelName;
    this.postProcessing = _value.postProcessing
      ? new PostProcessingOptions(_value.postProcessing)
      : undefined;
    this.utteranceDetection = _value.utteranceDetection
      ? new UtteranceDetectionOptions(_value.utteranceDetection)
      : undefined;
    this.pyannote = _value.pyannote ? new Pyannote(_value.pyannote) : undefined;
    this.silero = _value.silero ? new Silero(_value.silero) : undefined;
    this.returnOptions = _value.returnOptions
      ? new TranscriptionReturnOptions(_value.returnOptions)
      : undefined;
    this.language = _value.language;
    this.task = _value.task;
    this.s2tServiceConfig = _value.s2tServiceConfig
      ? new googleProtobuf001.Struct(_value.s2tServiceConfig)
      : undefined;
    this.s2tCloudProviderConfig = _value.s2tCloudProviderConfig
      ? new S2tCloudProviderConfig(_value.s2tCloudProviderConfig)
      : undefined;
    this.acousticModelLookahead = _value.acousticModelLookahead;
    TranscribeRequestConfig.refineValues(this);
  }
  get s2tPipelineId(): string {
    return this._s2tPipelineId;
  }
  set s2tPipelineId(value: string) {
    this._s2tPipelineId = value;
  }
  get decoding(): Decoding {
    return this._decoding;
  }
  set decoding(value: Decoding) {
    this._decoding = value;
  }
  get languageModelName(): string {
    return this._languageModelName;
  }
  set languageModelName(value: string) {
    if (value !== undefined && value !== null) {
      this._oneofLanguageModelName =
        TranscribeRequestConfig.OneofLanguageModelNameCase.languageModelName;
    }
    this._languageModelName = value;
  }
  get postProcessing(): PostProcessingOptions | undefined {
    return this._postProcessing;
  }
  set postProcessing(value: PostProcessingOptions | undefined) {
    if (value !== undefined && value !== null) {
      this._oneofPostProcessing =
        TranscribeRequestConfig.OneofPostProcessingCase.postProcessing;
    }
    this._postProcessing = value;
  }
  get utteranceDetection(): UtteranceDetectionOptions | undefined {
    return this._utteranceDetection;
  }
  set utteranceDetection(value: UtteranceDetectionOptions | undefined) {
    if (value !== undefined && value !== null) {
      this._oneofUtteranceDetection =
        TranscribeRequestConfig.OneofUtteranceDetectionCase.utteranceDetection;
    }
    this._utteranceDetection = value;
  }
  get pyannote(): Pyannote | undefined {
    return this._pyannote;
  }
  set pyannote(value: Pyannote | undefined) {
    if (value !== undefined && value !== null) {
      this._silero = undefined;
      this._voiceActivityDetection =
        TranscribeRequestConfig.VoiceActivityDetectionCase.pyannote;
    }
    this._pyannote = value;
  }
  get silero(): Silero | undefined {
    return this._silero;
  }
  set silero(value: Silero | undefined) {
    if (value !== undefined && value !== null) {
      this._pyannote = undefined;
      this._voiceActivityDetection =
        TranscribeRequestConfig.VoiceActivityDetectionCase.silero;
    }
    this._silero = value;
  }
  get returnOptions(): TranscriptionReturnOptions | undefined {
    return this._returnOptions;
  }
  set returnOptions(value: TranscriptionReturnOptions | undefined) {
    if (value !== undefined && value !== null) {
      this._oneofReturnOptions =
        TranscribeRequestConfig.OneofReturnOptionsCase.returnOptions;
    }
    this._returnOptions = value;
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get task(): string {
    return this._task;
  }
  set task(value: string) {
    this._task = value;
  }
  get s2tServiceConfig(): googleProtobuf001.Struct | undefined {
    return this._s2tServiceConfig;
  }
  set s2tServiceConfig(value: googleProtobuf001.Struct | undefined) {
    this._s2tServiceConfig = value;
  }
  get s2tCloudProviderConfig(): S2tCloudProviderConfig | undefined {
    return this._s2tCloudProviderConfig;
  }
  set s2tCloudProviderConfig(value: S2tCloudProviderConfig | undefined) {
    this._s2tCloudProviderConfig = value;
  }
  get acousticModelLookahead(): string {
    return this._acousticModelLookahead;
  }
  set acousticModelLookahead(value: string) {
    this._acousticModelLookahead = value;
  }
  get oneofLanguageModelName() {
    return this._oneofLanguageModelName;
  }
  get oneofPostProcessing() {
    return this._oneofPostProcessing;
  }
  get oneofUtteranceDetection() {
    return this._oneofUtteranceDetection;
  }
  get voiceActivityDetection() {
    return this._voiceActivityDetection;
  }
  get oneofReturnOptions() {
    return this._oneofReturnOptions;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TranscribeRequestConfig.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TranscribeRequestConfig.AsObject {
    return {
      s2tPipelineId: this.s2tPipelineId,
      decoding: this.decoding,
      languageModelName: this.languageModelName,
      postProcessing: this.postProcessing
        ? this.postProcessing.toObject()
        : undefined,
      utteranceDetection: this.utteranceDetection
        ? this.utteranceDetection.toObject()
        : undefined,
      pyannote: this.pyannote ? this.pyannote.toObject() : undefined,
      silero: this.silero ? this.silero.toObject() : undefined,
      returnOptions: this.returnOptions
        ? this.returnOptions.toObject()
        : undefined,
      language: this.language,
      task: this.task,
      s2tServiceConfig: this.s2tServiceConfig
        ? this.s2tServiceConfig.toObject()
        : undefined,
      s2tCloudProviderConfig: this.s2tCloudProviderConfig
        ? this.s2tCloudProviderConfig.toObject()
        : undefined,
      acousticModelLookahead: this.acousticModelLookahead
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TranscribeRequestConfig.AsProtobufJSON {
    return {
      s2tPipelineId: this.s2tPipelineId,
      decoding:
        Decoding[
          this.decoding === null || this.decoding === undefined
            ? 0
            : this.decoding
        ],
      languageModelName:
        this.languageModelName === null || this.languageModelName === undefined
          ? null
          : this.languageModelName,
      postProcessing: this.postProcessing
        ? this.postProcessing.toProtobufJSON(options)
        : null,
      utteranceDetection: this.utteranceDetection
        ? this.utteranceDetection.toProtobufJSON(options)
        : null,
      pyannote: this.pyannote ? this.pyannote.toProtobufJSON(options) : null,
      silero: this.silero ? this.silero.toProtobufJSON(options) : null,
      returnOptions: this.returnOptions
        ? this.returnOptions.toProtobufJSON(options)
        : null,
      language: this.language,
      task: this.task,
      s2tServiceConfig: this.s2tServiceConfig
        ? this.s2tServiceConfig.toProtobufJSON(options)
        : null,
      s2tCloudProviderConfig: this.s2tCloudProviderConfig
        ? this.s2tCloudProviderConfig.toProtobufJSON(options)
        : null,
      acousticModelLookahead: this.acousticModelLookahead
    };
  }
}
export module TranscribeRequestConfig {
  /**
   * Standard JavaScript object representation for TranscribeRequestConfig
   */
  export interface AsObject {
    s2tPipelineId: string;
    decoding: Decoding;
    languageModelName: string;
    postProcessing?: PostProcessingOptions.AsObject;
    utteranceDetection?: UtteranceDetectionOptions.AsObject;
    pyannote?: Pyannote.AsObject;
    silero?: Silero.AsObject;
    returnOptions?: TranscriptionReturnOptions.AsObject;
    language: string;
    task: string;
    s2tServiceConfig?: googleProtobuf001.Struct.AsObject;
    s2tCloudProviderConfig?: S2tCloudProviderConfig.AsObject;
    acousticModelLookahead: string;
  }

  /**
   * Protobuf JSON representation for TranscribeRequestConfig
   */
  export interface AsProtobufJSON {
    s2tPipelineId: string;
    decoding: string;
    languageModelName: string | null;
    postProcessing: PostProcessingOptions.AsProtobufJSON | null;
    utteranceDetection: UtteranceDetectionOptions.AsProtobufJSON | null;
    pyannote: Pyannote.AsProtobufJSON | null;
    silero: Silero.AsProtobufJSON | null;
    returnOptions: TranscriptionReturnOptions.AsProtobufJSON | null;
    language: string;
    task: string;
    s2tServiceConfig: googleProtobuf001.Struct.AsProtobufJSON | null;
    s2tCloudProviderConfig: S2tCloudProviderConfig.AsProtobufJSON | null;
    acousticModelLookahead: string;
  }
  export enum OneofLanguageModelNameCase {
    none = 0,
    languageModelName = 1
  }
  export enum OneofPostProcessingCase {
    none = 0,
    postProcessing = 1
  }
  export enum OneofUtteranceDetectionCase {
    none = 0,
    utteranceDetection = 1
  }
  export enum VoiceActivityDetectionCase {
    none = 0,
    pyannote = 1,
    silero = 2
  }
  export enum OneofReturnOptionsCase {
    none = 0,
    returnOptions = 1
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudProviderConfig
 */
export class S2tCloudProviderConfig implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudProviderConfig';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudProviderConfig();
    S2tCloudProviderConfig.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudProviderConfig) {
    _instance.s2tCloudProviderConfigAmazon =
      _instance.s2tCloudProviderConfigAmazon || undefined;
    _instance.s2tCloudProviderConfigDeepgram =
      _instance.s2tCloudProviderConfigDeepgram || undefined;
    _instance.s2tCloudProviderConfigGoogle =
      _instance.s2tCloudProviderConfigGoogle || undefined;
    _instance.s2tCloudProviderConfigMicrosoft =
      _instance.s2tCloudProviderConfigMicrosoft || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudProviderConfig,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.s2tCloudProviderConfigAmazon = new S2tCloudProviderConfigAmazon();
          _reader.readMessage(
            _instance.s2tCloudProviderConfigAmazon,
            S2tCloudProviderConfigAmazon.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.s2tCloudProviderConfigDeepgram = new S2tCloudProviderConfigDeepgram();
          _reader.readMessage(
            _instance.s2tCloudProviderConfigDeepgram,
            S2tCloudProviderConfigDeepgram.deserializeBinaryFromReader
          );
          break;
        case 3:
          _instance.s2tCloudProviderConfigGoogle = new S2tCloudProviderConfigGoogle();
          _reader.readMessage(
            _instance.s2tCloudProviderConfigGoogle,
            S2tCloudProviderConfigGoogle.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.s2tCloudProviderConfigMicrosoft = new S2tCloudProviderConfigMicrosoft();
          _reader.readMessage(
            _instance.s2tCloudProviderConfigMicrosoft,
            S2tCloudProviderConfigMicrosoft.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudProviderConfig.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudProviderConfig,
    _writer: BinaryWriter
  ) {
    if (_instance.s2tCloudProviderConfigAmazon) {
      _writer.writeMessage(
        1,
        _instance.s2tCloudProviderConfigAmazon as any,
        S2tCloudProviderConfigAmazon.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudProviderConfigDeepgram) {
      _writer.writeMessage(
        2,
        _instance.s2tCloudProviderConfigDeepgram as any,
        S2tCloudProviderConfigDeepgram.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudProviderConfigGoogle) {
      _writer.writeMessage(
        3,
        _instance.s2tCloudProviderConfigGoogle as any,
        S2tCloudProviderConfigGoogle.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudProviderConfigMicrosoft) {
      _writer.writeMessage(
        4,
        _instance.s2tCloudProviderConfigMicrosoft as any,
        S2tCloudProviderConfigMicrosoft.serializeBinaryToWriter
      );
    }
  }

  private _s2tCloudProviderConfigAmazon?: S2tCloudProviderConfigAmazon;
  private _s2tCloudProviderConfigDeepgram?: S2tCloudProviderConfigDeepgram;
  private _s2tCloudProviderConfigGoogle?: S2tCloudProviderConfigGoogle;
  private _s2tCloudProviderConfigMicrosoft?: S2tCloudProviderConfigMicrosoft;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudProviderConfig to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tCloudProviderConfig.AsObject>) {
    _value = _value || {};
    this.s2tCloudProviderConfigAmazon = _value.s2tCloudProviderConfigAmazon
      ? new S2tCloudProviderConfigAmazon(_value.s2tCloudProviderConfigAmazon)
      : undefined;
    this.s2tCloudProviderConfigDeepgram = _value.s2tCloudProviderConfigDeepgram
      ? new S2tCloudProviderConfigDeepgram(
          _value.s2tCloudProviderConfigDeepgram
        )
      : undefined;
    this.s2tCloudProviderConfigGoogle = _value.s2tCloudProviderConfigGoogle
      ? new S2tCloudProviderConfigGoogle(_value.s2tCloudProviderConfigGoogle)
      : undefined;
    this.s2tCloudProviderConfigMicrosoft = _value.s2tCloudProviderConfigMicrosoft
      ? new S2tCloudProviderConfigMicrosoft(
          _value.s2tCloudProviderConfigMicrosoft
        )
      : undefined;
    S2tCloudProviderConfig.refineValues(this);
  }
  get s2tCloudProviderConfigAmazon(): S2tCloudProviderConfigAmazon | undefined {
    return this._s2tCloudProviderConfigAmazon;
  }
  set s2tCloudProviderConfigAmazon(
    value: S2tCloudProviderConfigAmazon | undefined
  ) {
    this._s2tCloudProviderConfigAmazon = value;
  }
  get s2tCloudProviderConfigDeepgram():
    | S2tCloudProviderConfigDeepgram
    | undefined {
    return this._s2tCloudProviderConfigDeepgram;
  }
  set s2tCloudProviderConfigDeepgram(
    value: S2tCloudProviderConfigDeepgram | undefined
  ) {
    this._s2tCloudProviderConfigDeepgram = value;
  }
  get s2tCloudProviderConfigGoogle(): S2tCloudProviderConfigGoogle | undefined {
    return this._s2tCloudProviderConfigGoogle;
  }
  set s2tCloudProviderConfigGoogle(
    value: S2tCloudProviderConfigGoogle | undefined
  ) {
    this._s2tCloudProviderConfigGoogle = value;
  }
  get s2tCloudProviderConfigMicrosoft():
    | S2tCloudProviderConfigMicrosoft
    | undefined {
    return this._s2tCloudProviderConfigMicrosoft;
  }
  set s2tCloudProviderConfigMicrosoft(
    value: S2tCloudProviderConfigMicrosoft | undefined
  ) {
    this._s2tCloudProviderConfigMicrosoft = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudProviderConfig.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudProviderConfig.AsObject {
    return {
      s2tCloudProviderConfigAmazon: this.s2tCloudProviderConfigAmazon
        ? this.s2tCloudProviderConfigAmazon.toObject()
        : undefined,
      s2tCloudProviderConfigDeepgram: this.s2tCloudProviderConfigDeepgram
        ? this.s2tCloudProviderConfigDeepgram.toObject()
        : undefined,
      s2tCloudProviderConfigGoogle: this.s2tCloudProviderConfigGoogle
        ? this.s2tCloudProviderConfigGoogle.toObject()
        : undefined,
      s2tCloudProviderConfigMicrosoft: this.s2tCloudProviderConfigMicrosoft
        ? this.s2tCloudProviderConfigMicrosoft.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudProviderConfig.AsProtobufJSON {
    return {
      s2tCloudProviderConfigAmazon: this.s2tCloudProviderConfigAmazon
        ? this.s2tCloudProviderConfigAmazon.toProtobufJSON(options)
        : null,
      s2tCloudProviderConfigDeepgram: this.s2tCloudProviderConfigDeepgram
        ? this.s2tCloudProviderConfigDeepgram.toProtobufJSON(options)
        : null,
      s2tCloudProviderConfigGoogle: this.s2tCloudProviderConfigGoogle
        ? this.s2tCloudProviderConfigGoogle.toProtobufJSON(options)
        : null,
      s2tCloudProviderConfigMicrosoft: this.s2tCloudProviderConfigMicrosoft
        ? this.s2tCloudProviderConfigMicrosoft.toProtobufJSON(options)
        : null
    };
  }
}
export module S2tCloudProviderConfig {
  /**
   * Standard JavaScript object representation for S2tCloudProviderConfig
   */
  export interface AsObject {
    s2tCloudProviderConfigAmazon?: S2tCloudProviderConfigAmazon.AsObject;
    s2tCloudProviderConfigDeepgram?: S2tCloudProviderConfigDeepgram.AsObject;
    s2tCloudProviderConfigGoogle?: S2tCloudProviderConfigGoogle.AsObject;
    s2tCloudProviderConfigMicrosoft?: S2tCloudProviderConfigMicrosoft.AsObject;
  }

  /**
   * Protobuf JSON representation for S2tCloudProviderConfig
   */
  export interface AsProtobufJSON {
    s2tCloudProviderConfigAmazon: S2tCloudProviderConfigAmazon.AsProtobufJSON | null;
    s2tCloudProviderConfigDeepgram: S2tCloudProviderConfigDeepgram.AsProtobufJSON | null;
    s2tCloudProviderConfigGoogle: S2tCloudProviderConfigGoogle.AsProtobufJSON | null;
    s2tCloudProviderConfigMicrosoft: S2tCloudProviderConfigMicrosoft.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudProviderConfigAmazon
 */
export class S2tCloudProviderConfigAmazon implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudProviderConfigAmazon';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudProviderConfigAmazon();
    S2tCloudProviderConfigAmazon.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudProviderConfigAmazon) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudProviderConfigAmazon,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.enablePartialResultsStabilization = _reader.readBool();
          break;
        case 2:
          _instance.partialResultsStability = _reader.readString();
          break;
        case 3:
          _instance.languageModelName = _reader.readString();
          break;
        case 4:
          _instance.vocabularyName = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudProviderConfigAmazon.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudProviderConfigAmazon,
    _writer: BinaryWriter
  ) {
    if (
      _instance.enablePartialResultsStabilization !== undefined &&
      _instance.enablePartialResultsStabilization !== null
    ) {
      _writer.writeBool(1, _instance.enablePartialResultsStabilization);
    }
    if (
      _instance.partialResultsStability !== undefined &&
      _instance.partialResultsStability !== null
    ) {
      _writer.writeString(2, _instance.partialResultsStability);
    }
    if (
      _instance.languageModelName !== undefined &&
      _instance.languageModelName !== null
    ) {
      _writer.writeString(3, _instance.languageModelName);
    }
    if (
      _instance.vocabularyName !== undefined &&
      _instance.vocabularyName !== null
    ) {
      _writer.writeString(4, _instance.vocabularyName);
    }
  }

  private _enablePartialResultsStabilization: boolean;
  private _partialResultsStability: string;
  private _languageModelName: string;
  private _vocabularyName: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudProviderConfigAmazon to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tCloudProviderConfigAmazon.AsObject>
  ) {
    _value = _value || {};
    this.enablePartialResultsStabilization =
      _value.enablePartialResultsStabilization;
    this.partialResultsStability = _value.partialResultsStability;
    this.languageModelName = _value.languageModelName;
    this.vocabularyName = _value.vocabularyName;
    S2tCloudProviderConfigAmazon.refineValues(this);
  }
  get enablePartialResultsStabilization(): boolean {
    return this._enablePartialResultsStabilization;
  }
  set enablePartialResultsStabilization(value: boolean) {
    this._enablePartialResultsStabilization = value;
  }
  get partialResultsStability(): string {
    return this._partialResultsStability;
  }
  set partialResultsStability(value: string) {
    this._partialResultsStability = value;
  }
  get languageModelName(): string {
    return this._languageModelName;
  }
  set languageModelName(value: string) {
    this._languageModelName = value;
  }
  get vocabularyName(): string {
    return this._vocabularyName;
  }
  set vocabularyName(value: string) {
    this._vocabularyName = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudProviderConfigAmazon.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudProviderConfigAmazon.AsObject {
    return {
      enablePartialResultsStabilization: this.enablePartialResultsStabilization,
      partialResultsStability: this.partialResultsStability,
      languageModelName: this.languageModelName,
      vocabularyName: this.vocabularyName
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudProviderConfigAmazon.AsProtobufJSON {
    return {
      enablePartialResultsStabilization: this.enablePartialResultsStabilization,
      partialResultsStability: this.partialResultsStability,
      languageModelName: this.languageModelName,
      vocabularyName: this.vocabularyName
    };
  }
}
export module S2tCloudProviderConfigAmazon {
  /**
   * Standard JavaScript object representation for S2tCloudProviderConfigAmazon
   */
  export interface AsObject {
    enablePartialResultsStabilization: boolean;
    partialResultsStability: string;
    languageModelName: string;
    vocabularyName: string;
  }

  /**
   * Protobuf JSON representation for S2tCloudProviderConfigAmazon
   */
  export interface AsProtobufJSON {
    enablePartialResultsStabilization: boolean;
    partialResultsStability: string;
    languageModelName: string;
    vocabularyName: string;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudProviderConfigDeepgram
 */
export class S2tCloudProviderConfigDeepgram implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudProviderConfigDeepgram';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudProviderConfigDeepgram();
    S2tCloudProviderConfigDeepgram.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudProviderConfigDeepgram) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudProviderConfigDeepgram,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.punctuate = _reader.readBool();
          break;
        case 2:
          _instance.smartFormat = _reader.readBool();
          break;
        case 3:
          _instance.numerals = _reader.readBool();
          break;
        case 4:
          _instance.measurements = _reader.readBool();
          break;
        case 5:
          _instance.dictation = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudProviderConfigDeepgram.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudProviderConfigDeepgram,
    _writer: BinaryWriter
  ) {
    if (_instance.punctuate !== undefined && _instance.punctuate !== null) {
      _writer.writeBool(1, _instance.punctuate);
    }
    if (_instance.smartFormat !== undefined && _instance.smartFormat !== null) {
      _writer.writeBool(2, _instance.smartFormat);
    }
    if (_instance.numerals !== undefined && _instance.numerals !== null) {
      _writer.writeBool(3, _instance.numerals);
    }
    if (
      _instance.measurements !== undefined &&
      _instance.measurements !== null
    ) {
      _writer.writeBool(4, _instance.measurements);
    }
    if (_instance.dictation !== undefined && _instance.dictation !== null) {
      _writer.writeBool(5, _instance.dictation);
    }
  }

  private _punctuate: boolean;
  private _smartFormat: boolean;
  private _numerals: boolean;
  private _measurements: boolean;
  private _dictation: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudProviderConfigDeepgram to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tCloudProviderConfigDeepgram.AsObject>
  ) {
    _value = _value || {};
    this.punctuate = _value.punctuate;
    this.smartFormat = _value.smartFormat;
    this.numerals = _value.numerals;
    this.measurements = _value.measurements;
    this.dictation = _value.dictation;
    S2tCloudProviderConfigDeepgram.refineValues(this);
  }
  get punctuate(): boolean {
    return this._punctuate;
  }
  set punctuate(value: boolean) {
    this._punctuate = value;
  }
  get smartFormat(): boolean {
    return this._smartFormat;
  }
  set smartFormat(value: boolean) {
    this._smartFormat = value;
  }
  get numerals(): boolean {
    return this._numerals;
  }
  set numerals(value: boolean) {
    this._numerals = value;
  }
  get measurements(): boolean {
    return this._measurements;
  }
  set measurements(value: boolean) {
    this._measurements = value;
  }
  get dictation(): boolean {
    return this._dictation;
  }
  set dictation(value: boolean) {
    this._dictation = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudProviderConfigDeepgram.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudProviderConfigDeepgram.AsObject {
    return {
      punctuate: this.punctuate,
      smartFormat: this.smartFormat,
      numerals: this.numerals,
      measurements: this.measurements,
      dictation: this.dictation
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudProviderConfigDeepgram.AsProtobufJSON {
    return {
      punctuate: this.punctuate,
      smartFormat: this.smartFormat,
      numerals: this.numerals,
      measurements: this.measurements,
      dictation: this.dictation
    };
  }
}
export module S2tCloudProviderConfigDeepgram {
  /**
   * Standard JavaScript object representation for S2tCloudProviderConfigDeepgram
   */
  export interface AsObject {
    punctuate: boolean;
    smartFormat: boolean;
    numerals: boolean;
    measurements: boolean;
    dictation: boolean;
  }

  /**
   * Protobuf JSON representation for S2tCloudProviderConfigDeepgram
   */
  export interface AsProtobufJSON {
    punctuate: boolean;
    smartFormat: boolean;
    numerals: boolean;
    measurements: boolean;
    dictation: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudProviderConfigGoogle
 */
export class S2tCloudProviderConfigGoogle implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudProviderConfigGoogle';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudProviderConfigGoogle();
    S2tCloudProviderConfigGoogle.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudProviderConfigGoogle) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudProviderConfigGoogle,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.enableAutomaticPunctuation = _reader.readBool();
          break;
        case 2:
          _instance.enableWordTimeOffsets = _reader.readBool();
          break;
        case 3:
          _instance.enableWordConfidence = _reader.readBool();
          break;
        case 4:
          _instance.transcriptNormalization = _reader.readBool();
          break;
        case 5:
          _instance.maxAlternatives = _reader.readInt32();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudProviderConfigGoogle.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudProviderConfigGoogle,
    _writer: BinaryWriter
  ) {
    if (
      _instance.enableAutomaticPunctuation !== undefined &&
      _instance.enableAutomaticPunctuation !== null
    ) {
      _writer.writeBool(1, _instance.enableAutomaticPunctuation);
    }
    if (
      _instance.enableWordTimeOffsets !== undefined &&
      _instance.enableWordTimeOffsets !== null
    ) {
      _writer.writeBool(2, _instance.enableWordTimeOffsets);
    }
    if (
      _instance.enableWordConfidence !== undefined &&
      _instance.enableWordConfidence !== null
    ) {
      _writer.writeBool(3, _instance.enableWordConfidence);
    }
    if (
      _instance.transcriptNormalization !== undefined &&
      _instance.transcriptNormalization !== null
    ) {
      _writer.writeBool(4, _instance.transcriptNormalization);
    }
    if (
      _instance.maxAlternatives !== undefined &&
      _instance.maxAlternatives !== null
    ) {
      _writer.writeInt32(5, _instance.maxAlternatives);
    }
  }

  private _enableAutomaticPunctuation: boolean;
  private _enableWordTimeOffsets: boolean;
  private _enableWordConfidence: boolean;
  private _transcriptNormalization: boolean;
  private _maxAlternatives: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudProviderConfigGoogle to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tCloudProviderConfigGoogle.AsObject>
  ) {
    _value = _value || {};
    this.enableAutomaticPunctuation = _value.enableAutomaticPunctuation;
    this.enableWordTimeOffsets = _value.enableWordTimeOffsets;
    this.enableWordConfidence = _value.enableWordConfidence;
    this.transcriptNormalization = _value.transcriptNormalization;
    this.maxAlternatives = _value.maxAlternatives;
    S2tCloudProviderConfigGoogle.refineValues(this);
  }
  get enableAutomaticPunctuation(): boolean {
    return this._enableAutomaticPunctuation;
  }
  set enableAutomaticPunctuation(value: boolean) {
    this._enableAutomaticPunctuation = value;
  }
  get enableWordTimeOffsets(): boolean {
    return this._enableWordTimeOffsets;
  }
  set enableWordTimeOffsets(value: boolean) {
    this._enableWordTimeOffsets = value;
  }
  get enableWordConfidence(): boolean {
    return this._enableWordConfidence;
  }
  set enableWordConfidence(value: boolean) {
    this._enableWordConfidence = value;
  }
  get transcriptNormalization(): boolean {
    return this._transcriptNormalization;
  }
  set transcriptNormalization(value: boolean) {
    this._transcriptNormalization = value;
  }
  get maxAlternatives(): number {
    return this._maxAlternatives;
  }
  set maxAlternatives(value: number) {
    this._maxAlternatives = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudProviderConfigGoogle.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudProviderConfigGoogle.AsObject {
    return {
      enableAutomaticPunctuation: this.enableAutomaticPunctuation,
      enableWordTimeOffsets: this.enableWordTimeOffsets,
      enableWordConfidence: this.enableWordConfidence,
      transcriptNormalization: this.transcriptNormalization,
      maxAlternatives: this.maxAlternatives
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudProviderConfigGoogle.AsProtobufJSON {
    return {
      enableAutomaticPunctuation: this.enableAutomaticPunctuation,
      enableWordTimeOffsets: this.enableWordTimeOffsets,
      enableWordConfidence: this.enableWordConfidence,
      transcriptNormalization: this.transcriptNormalization,
      maxAlternatives: this.maxAlternatives
    };
  }
}
export module S2tCloudProviderConfigGoogle {
  /**
   * Standard JavaScript object representation for S2tCloudProviderConfigGoogle
   */
  export interface AsObject {
    enableAutomaticPunctuation: boolean;
    enableWordTimeOffsets: boolean;
    enableWordConfidence: boolean;
    transcriptNormalization: boolean;
    maxAlternatives: number;
  }

  /**
   * Protobuf JSON representation for S2tCloudProviderConfigGoogle
   */
  export interface AsProtobufJSON {
    enableAutomaticPunctuation: boolean;
    enableWordTimeOffsets: boolean;
    enableWordConfidence: boolean;
    transcriptNormalization: boolean;
    maxAlternatives: number;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudProviderConfigMicrosoft
 */
export class S2tCloudProviderConfigMicrosoft implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudProviderConfigMicrosoft';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudProviderConfigMicrosoft();
    S2tCloudProviderConfigMicrosoft.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudProviderConfigMicrosoft) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudProviderConfigMicrosoft,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.useFastTranscriptionApi = _reader.readBool();
          break;
        case 2:
          _instance.useDetailedOutputFormat = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudProviderConfigMicrosoft.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudProviderConfigMicrosoft,
    _writer: BinaryWriter
  ) {
    if (
      _instance.useFastTranscriptionApi !== undefined &&
      _instance.useFastTranscriptionApi !== null
    ) {
      _writer.writeBool(1, _instance.useFastTranscriptionApi);
    }
    if (
      _instance.useDetailedOutputFormat !== undefined &&
      _instance.useDetailedOutputFormat !== null
    ) {
      _writer.writeBool(2, _instance.useDetailedOutputFormat);
    }
  }

  private _useFastTranscriptionApi: boolean;
  private _useDetailedOutputFormat: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudProviderConfigMicrosoft to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tCloudProviderConfigMicrosoft.AsObject>
  ) {
    _value = _value || {};
    this.useFastTranscriptionApi = _value.useFastTranscriptionApi;
    this.useDetailedOutputFormat = _value.useDetailedOutputFormat;
    S2tCloudProviderConfigMicrosoft.refineValues(this);
  }
  get useFastTranscriptionApi(): boolean {
    return this._useFastTranscriptionApi;
  }
  set useFastTranscriptionApi(value: boolean) {
    this._useFastTranscriptionApi = value;
  }
  get useDetailedOutputFormat(): boolean {
    return this._useDetailedOutputFormat;
  }
  set useDetailedOutputFormat(value: boolean) {
    this._useDetailedOutputFormat = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudProviderConfigMicrosoft.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudProviderConfigMicrosoft.AsObject {
    return {
      useFastTranscriptionApi: this.useFastTranscriptionApi,
      useDetailedOutputFormat: this.useDetailedOutputFormat
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudProviderConfigMicrosoft.AsProtobufJSON {
    return {
      useFastTranscriptionApi: this.useFastTranscriptionApi,
      useDetailedOutputFormat: this.useDetailedOutputFormat
    };
  }
}
export module S2tCloudProviderConfigMicrosoft {
  /**
   * Standard JavaScript object representation for S2tCloudProviderConfigMicrosoft
   */
  export interface AsObject {
    useFastTranscriptionApi: boolean;
    useDetailedOutputFormat: boolean;
  }

  /**
   * Protobuf JSON representation for S2tCloudProviderConfigMicrosoft
   */
  export interface AsProtobufJSON {
    useFastTranscriptionApi: boolean;
    useDetailedOutputFormat: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.TranscriptionReturnOptions
 */
export class TranscriptionReturnOptions implements GrpcMessage {
  static id = 'ondewo.s2t.TranscriptionReturnOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TranscriptionReturnOptions();
    TranscriptionReturnOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TranscriptionReturnOptions) {
    _instance.returnStartOfSpeech = _instance.returnStartOfSpeech || false;
    _instance.returnAudio = _instance.returnAudio || false;
    _instance.returnConfidenceScore = _instance.returnConfidenceScore || false;
    _instance.returnAlternativeTranscriptions =
      _instance.returnAlternativeTranscriptions || false;
    _instance.returnAlternativeTranscriptionsNr =
      _instance.returnAlternativeTranscriptionsNr || 0;
    _instance.returnAlternativeWords =
      _instance.returnAlternativeWords || false;
    _instance.returnAlternativeWordsNr =
      _instance.returnAlternativeWordsNr || 0;
    _instance.returnWordTiming = _instance.returnWordTiming || false;
    _instance.returnEndOfSpeechCandidate =
      _instance.returnEndOfSpeechCandidate || false;
    _instance.returnTurnDecisions = _instance.returnTurnDecisions || false;
    _instance.returnProcessingMetrics =
      _instance.returnProcessingMetrics || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TranscriptionReturnOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.returnStartOfSpeech = _reader.readBool();
          break;
        case 2:
          _instance.returnAudio = _reader.readBool();
          break;
        case 3:
          _instance.returnConfidenceScore = _reader.readBool();
          break;
        case 4:
          _instance.returnAlternativeTranscriptions = _reader.readBool();
          break;
        case 5:
          _instance.returnAlternativeTranscriptionsNr = _reader.readInt32();
          break;
        case 6:
          _instance.returnAlternativeWords = _reader.readBool();
          break;
        case 7:
          _instance.returnAlternativeWordsNr = _reader.readInt32();
          break;
        case 8:
          _instance.returnWordTiming = _reader.readBool();
          break;
        case 9:
          _instance.returnEndOfSpeechCandidate = _reader.readBool();
          break;
        case 10:
          _instance.returnTurnDecisions = _reader.readBool();
          break;
        case 11:
          _instance.returnProcessingMetrics = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    TranscriptionReturnOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TranscriptionReturnOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.returnStartOfSpeech) {
      _writer.writeBool(1, _instance.returnStartOfSpeech);
    }
    if (_instance.returnAudio) {
      _writer.writeBool(2, _instance.returnAudio);
    }
    if (_instance.returnConfidenceScore) {
      _writer.writeBool(3, _instance.returnConfidenceScore);
    }
    if (_instance.returnAlternativeTranscriptions) {
      _writer.writeBool(4, _instance.returnAlternativeTranscriptions);
    }
    if (_instance.returnAlternativeTranscriptionsNr) {
      _writer.writeInt32(5, _instance.returnAlternativeTranscriptionsNr);
    }
    if (_instance.returnAlternativeWords) {
      _writer.writeBool(6, _instance.returnAlternativeWords);
    }
    if (_instance.returnAlternativeWordsNr) {
      _writer.writeInt32(7, _instance.returnAlternativeWordsNr);
    }
    if (_instance.returnWordTiming) {
      _writer.writeBool(8, _instance.returnWordTiming);
    }
    if (_instance.returnEndOfSpeechCandidate) {
      _writer.writeBool(9, _instance.returnEndOfSpeechCandidate);
    }
    if (_instance.returnTurnDecisions) {
      _writer.writeBool(10, _instance.returnTurnDecisions);
    }
    if (_instance.returnProcessingMetrics) {
      _writer.writeBool(11, _instance.returnProcessingMetrics);
    }
  }

  private _returnStartOfSpeech: boolean;
  private _returnAudio: boolean;
  private _returnConfidenceScore: boolean;
  private _returnAlternativeTranscriptions: boolean;
  private _returnAlternativeTranscriptionsNr: number;
  private _returnAlternativeWords: boolean;
  private _returnAlternativeWordsNr: number;
  private _returnWordTiming: boolean;
  private _returnEndOfSpeechCandidate: boolean;
  private _returnTurnDecisions: boolean;
  private _returnProcessingMetrics: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TranscriptionReturnOptions to deeply clone from
   */
  constructor(_value?: RecursivePartial<TranscriptionReturnOptions.AsObject>) {
    _value = _value || {};
    this.returnStartOfSpeech = _value.returnStartOfSpeech;
    this.returnAudio = _value.returnAudio;
    this.returnConfidenceScore = _value.returnConfidenceScore;
    this.returnAlternativeTranscriptions =
      _value.returnAlternativeTranscriptions;
    this.returnAlternativeTranscriptionsNr =
      _value.returnAlternativeTranscriptionsNr;
    this.returnAlternativeWords = _value.returnAlternativeWords;
    this.returnAlternativeWordsNr = _value.returnAlternativeWordsNr;
    this.returnWordTiming = _value.returnWordTiming;
    this.returnEndOfSpeechCandidate = _value.returnEndOfSpeechCandidate;
    this.returnTurnDecisions = _value.returnTurnDecisions;
    this.returnProcessingMetrics = _value.returnProcessingMetrics;
    TranscriptionReturnOptions.refineValues(this);
  }
  get returnStartOfSpeech(): boolean {
    return this._returnStartOfSpeech;
  }
  set returnStartOfSpeech(value: boolean) {
    this._returnStartOfSpeech = value;
  }
  get returnAudio(): boolean {
    return this._returnAudio;
  }
  set returnAudio(value: boolean) {
    this._returnAudio = value;
  }
  get returnConfidenceScore(): boolean {
    return this._returnConfidenceScore;
  }
  set returnConfidenceScore(value: boolean) {
    this._returnConfidenceScore = value;
  }
  get returnAlternativeTranscriptions(): boolean {
    return this._returnAlternativeTranscriptions;
  }
  set returnAlternativeTranscriptions(value: boolean) {
    this._returnAlternativeTranscriptions = value;
  }
  get returnAlternativeTranscriptionsNr(): number {
    return this._returnAlternativeTranscriptionsNr;
  }
  set returnAlternativeTranscriptionsNr(value: number) {
    this._returnAlternativeTranscriptionsNr = value;
  }
  get returnAlternativeWords(): boolean {
    return this._returnAlternativeWords;
  }
  set returnAlternativeWords(value: boolean) {
    this._returnAlternativeWords = value;
  }
  get returnAlternativeWordsNr(): number {
    return this._returnAlternativeWordsNr;
  }
  set returnAlternativeWordsNr(value: number) {
    this._returnAlternativeWordsNr = value;
  }
  get returnWordTiming(): boolean {
    return this._returnWordTiming;
  }
  set returnWordTiming(value: boolean) {
    this._returnWordTiming = value;
  }
  get returnEndOfSpeechCandidate(): boolean {
    return this._returnEndOfSpeechCandidate;
  }
  set returnEndOfSpeechCandidate(value: boolean) {
    this._returnEndOfSpeechCandidate = value;
  }
  get returnTurnDecisions(): boolean {
    return this._returnTurnDecisions;
  }
  set returnTurnDecisions(value: boolean) {
    this._returnTurnDecisions = value;
  }
  get returnProcessingMetrics(): boolean {
    return this._returnProcessingMetrics;
  }
  set returnProcessingMetrics(value: boolean) {
    this._returnProcessingMetrics = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TranscriptionReturnOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TranscriptionReturnOptions.AsObject {
    return {
      returnStartOfSpeech: this.returnStartOfSpeech,
      returnAudio: this.returnAudio,
      returnConfidenceScore: this.returnConfidenceScore,
      returnAlternativeTranscriptions: this.returnAlternativeTranscriptions,
      returnAlternativeTranscriptionsNr: this.returnAlternativeTranscriptionsNr,
      returnAlternativeWords: this.returnAlternativeWords,
      returnAlternativeWordsNr: this.returnAlternativeWordsNr,
      returnWordTiming: this.returnWordTiming,
      returnEndOfSpeechCandidate: this.returnEndOfSpeechCandidate,
      returnTurnDecisions: this.returnTurnDecisions,
      returnProcessingMetrics: this.returnProcessingMetrics
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TranscriptionReturnOptions.AsProtobufJSON {
    return {
      returnStartOfSpeech: this.returnStartOfSpeech,
      returnAudio: this.returnAudio,
      returnConfidenceScore: this.returnConfidenceScore,
      returnAlternativeTranscriptions: this.returnAlternativeTranscriptions,
      returnAlternativeTranscriptionsNr: this.returnAlternativeTranscriptionsNr,
      returnAlternativeWords: this.returnAlternativeWords,
      returnAlternativeWordsNr: this.returnAlternativeWordsNr,
      returnWordTiming: this.returnWordTiming,
      returnEndOfSpeechCandidate: this.returnEndOfSpeechCandidate,
      returnTurnDecisions: this.returnTurnDecisions,
      returnProcessingMetrics: this.returnProcessingMetrics
    };
  }
}
export module TranscriptionReturnOptions {
  /**
   * Standard JavaScript object representation for TranscriptionReturnOptions
   */
  export interface AsObject {
    returnStartOfSpeech: boolean;
    returnAudio: boolean;
    returnConfidenceScore: boolean;
    returnAlternativeTranscriptions: boolean;
    returnAlternativeTranscriptionsNr: number;
    returnAlternativeWords: boolean;
    returnAlternativeWordsNr: number;
    returnWordTiming: boolean;
    returnEndOfSpeechCandidate: boolean;
    returnTurnDecisions: boolean;
    returnProcessingMetrics: boolean;
  }

  /**
   * Protobuf JSON representation for TranscriptionReturnOptions
   */
  export interface AsProtobufJSON {
    returnStartOfSpeech: boolean;
    returnAudio: boolean;
    returnConfidenceScore: boolean;
    returnAlternativeTranscriptions: boolean;
    returnAlternativeTranscriptionsNr: number;
    returnAlternativeWords: boolean;
    returnAlternativeWordsNr: number;
    returnWordTiming: boolean;
    returnEndOfSpeechCandidate: boolean;
    returnTurnDecisions: boolean;
    returnProcessingMetrics: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.UtteranceDetectionOptions
 */
export class UtteranceDetectionOptions implements GrpcMessage {
  static id = 'ondewo.s2t.UtteranceDetectionOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new UtteranceDetectionOptions();
    UtteranceDetectionOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: UtteranceDetectionOptions) {
    _instance.nextChunkTimeout = _instance.nextChunkTimeout || 0;

  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: UtteranceDetectionOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.transcribeNotFinal = _reader.readBool();
          break;
        case 2:
          _instance.nextChunkTimeout = _reader.readFloat();
          break;
        case 3:
          _instance.turnDetection = new TurnDetectionOptions();
          _reader.readMessage(
            _instance.turnDetection,
            TurnDetectionOptions.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.minAudioChunkSize = _reader.readInt64String();
          break;
        case 5:
          _instance.transcribeNotFinalPeriodSeconds = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    UtteranceDetectionOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: UtteranceDetectionOptions,
    _writer: BinaryWriter
  ) {
    if (
      _instance.transcribeNotFinal ||
      _instance.transcribeNotFinal === false
    ) {
      _writer.writeBool(1, _instance.transcribeNotFinal);
    }
    if (_instance.nextChunkTimeout) {
      _writer.writeFloat(2, _instance.nextChunkTimeout);
    }
    if (_instance.turnDetection) {
      _writer.writeMessage(
        3,
        _instance.turnDetection as any,
        TurnDetectionOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.minAudioChunkSize !== undefined &&
      _instance.minAudioChunkSize !== null
    ) {
      _writer.writeInt64String(4, _instance.minAudioChunkSize);
    }
    if (
      _instance.transcribeNotFinalPeriodSeconds !== undefined &&
      _instance.transcribeNotFinalPeriodSeconds !== null
    ) {
      _writer.writeFloat(5, _instance.transcribeNotFinalPeriodSeconds);
    }
  }

  private _transcribeNotFinal: boolean;
  private _nextChunkTimeout: number;
  private _turnDetection?: TurnDetectionOptions;
  private _minAudioChunkSize: string;
  private _transcribeNotFinalPeriodSeconds: number;

  private _oneofTranscribeNotFinal: UtteranceDetectionOptions.OneofTranscribeNotFinalCase =
    UtteranceDetectionOptions.OneofTranscribeNotFinalCase.none;
  private _oneofTurnDetection: UtteranceDetectionOptions.OneofTurnDetectionCase =
    UtteranceDetectionOptions.OneofTurnDetectionCase.none;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of UtteranceDetectionOptions to deeply clone from
   */
  constructor(_value?: RecursivePartial<UtteranceDetectionOptions.AsObject>) {
    _value = _value || {};
    this.transcribeNotFinal = _value.transcribeNotFinal;
    this.nextChunkTimeout = _value.nextChunkTimeout;
    this.turnDetection = _value.turnDetection
      ? new TurnDetectionOptions(_value.turnDetection)
      : undefined;
    this.minAudioChunkSize = _value.minAudioChunkSize;
    this.transcribeNotFinalPeriodSeconds =
      _value.transcribeNotFinalPeriodSeconds;
    UtteranceDetectionOptions.refineValues(this);
  }
  get transcribeNotFinal(): boolean {
    return this._transcribeNotFinal;
  }
  set transcribeNotFinal(value: boolean) {
    if (value !== undefined && value !== null) {
      this._oneofTranscribeNotFinal =
        UtteranceDetectionOptions.OneofTranscribeNotFinalCase.transcribeNotFinal;
    }
    this._transcribeNotFinal = value;
  }
  get nextChunkTimeout(): number {
    return this._nextChunkTimeout;
  }
  set nextChunkTimeout(value: number) {
    this._nextChunkTimeout = value;
  }
  get turnDetection(): TurnDetectionOptions | undefined {
    return this._turnDetection;
  }
  set turnDetection(value: TurnDetectionOptions | undefined) {
    if (value !== undefined && value !== null) {
      this._oneofTurnDetection =
        UtteranceDetectionOptions.OneofTurnDetectionCase.turnDetection;
    }
    this._turnDetection = value;
  }
  get minAudioChunkSize(): string {
    return this._minAudioChunkSize;
  }
  set minAudioChunkSize(value: string) {
    this._minAudioChunkSize = value;
  }
  get transcribeNotFinalPeriodSeconds(): number {
    return this._transcribeNotFinalPeriodSeconds;
  }
  set transcribeNotFinalPeriodSeconds(value: number) {
    this._transcribeNotFinalPeriodSeconds = value;
  }
  get oneofTranscribeNotFinal() {
    return this._oneofTranscribeNotFinal;
  }
  get oneofTurnDetection() {
    return this._oneofTurnDetection;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    UtteranceDetectionOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): UtteranceDetectionOptions.AsObject {
    return {
      transcribeNotFinal: this.transcribeNotFinal,
      nextChunkTimeout: this.nextChunkTimeout,
      turnDetection: this.turnDetection
        ? this.turnDetection.toObject()
        : undefined,
      minAudioChunkSize: this.minAudioChunkSize,
      transcribeNotFinalPeriodSeconds: this.transcribeNotFinalPeriodSeconds
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): UtteranceDetectionOptions.AsProtobufJSON {
    return {
      transcribeNotFinal: this.transcribeNotFinal,
      nextChunkTimeout: this.nextChunkTimeout,
      turnDetection: this.turnDetection
        ? this.turnDetection.toProtobufJSON(options)
        : null,
      minAudioChunkSize: this.minAudioChunkSize,
      transcribeNotFinalPeriodSeconds: this.transcribeNotFinalPeriodSeconds
    };
  }
}
export module UtteranceDetectionOptions {
  /**
   * Standard JavaScript object representation for UtteranceDetectionOptions
   */
  export interface AsObject {
    transcribeNotFinal: boolean;
    nextChunkTimeout: number;
    turnDetection?: TurnDetectionOptions.AsObject;
    minAudioChunkSize: string;
    transcribeNotFinalPeriodSeconds: number;
  }

  /**
   * Protobuf JSON representation for UtteranceDetectionOptions
   */
  export interface AsProtobufJSON {
    transcribeNotFinal: boolean;
    nextChunkTimeout: number;
    turnDetection: TurnDetectionOptions.AsProtobufJSON | null;
    minAudioChunkSize: string;
    transcribeNotFinalPeriodSeconds: number;
  }
  export enum OneofTranscribeNotFinalCase {
    none = 0,
    transcribeNotFinal = 1
  }
  export enum OneofTurnDetectionCase {
    none = 0,
    turnDetection = 1
  }
}

/**
 * Message implementation for ondewo.s2t.PostProcessingOptions
 */
export class PostProcessingOptions implements GrpcMessage {
  static id = 'ondewo.s2t.PostProcessingOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new PostProcessingOptions();
    PostProcessingOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: PostProcessingOptions) {
    _instance.spellingCorrection = _instance.spellingCorrection || false;
    _instance.normalize = _instance.normalize || false;
    _instance.config = _instance.config || undefined;
    _instance.llmPostProcessing = _instance.llmPostProcessing || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: PostProcessingOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.spellingCorrection = _reader.readBool();
          break;
        case 2:
          _instance.normalize = _reader.readBool();
          break;
        case 3:
          _instance.config = new PostProcessing();
          _reader.readMessage(
            _instance.config,
            PostProcessing.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.llmPostProcessing = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    PostProcessingOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: PostProcessingOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.spellingCorrection) {
      _writer.writeBool(1, _instance.spellingCorrection);
    }
    if (_instance.normalize) {
      _writer.writeBool(2, _instance.normalize);
    }
    if (_instance.config) {
      _writer.writeMessage(
        3,
        _instance.config as any,
        PostProcessing.serializeBinaryToWriter
      );
    }
    if (_instance.llmPostProcessing) {
      _writer.writeBool(4, _instance.llmPostProcessing);
    }
  }

  private _spellingCorrection: boolean;
  private _normalize: boolean;
  private _config?: PostProcessing;
  private _llmPostProcessing: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of PostProcessingOptions to deeply clone from
   */
  constructor(_value?: RecursivePartial<PostProcessingOptions.AsObject>) {
    _value = _value || {};
    this.spellingCorrection = _value.spellingCorrection;
    this.normalize = _value.normalize;
    this.config = _value.config ? new PostProcessing(_value.config) : undefined;
    this.llmPostProcessing = _value.llmPostProcessing;
    PostProcessingOptions.refineValues(this);
  }
  get spellingCorrection(): boolean {
    return this._spellingCorrection;
  }
  set spellingCorrection(value: boolean) {
    this._spellingCorrection = value;
  }
  get normalize(): boolean {
    return this._normalize;
  }
  set normalize(value: boolean) {
    this._normalize = value;
  }
  get config(): PostProcessing | undefined {
    return this._config;
  }
  set config(value: PostProcessing | undefined) {
    this._config = value;
  }
  get llmPostProcessing(): boolean {
    return this._llmPostProcessing;
  }
  set llmPostProcessing(value: boolean) {
    this._llmPostProcessing = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    PostProcessingOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): PostProcessingOptions.AsObject {
    return {
      spellingCorrection: this.spellingCorrection,
      normalize: this.normalize,
      config: this.config ? this.config.toObject() : undefined,
      llmPostProcessing: this.llmPostProcessing
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): PostProcessingOptions.AsProtobufJSON {
    return {
      spellingCorrection: this.spellingCorrection,
      normalize: this.normalize,
      config: this.config ? this.config.toProtobufJSON(options) : null,
      llmPostProcessing: this.llmPostProcessing
    };
  }
}
export module PostProcessingOptions {
  /**
   * Standard JavaScript object representation for PostProcessingOptions
   */
  export interface AsObject {
    spellingCorrection: boolean;
    normalize: boolean;
    config?: PostProcessing.AsObject;
    llmPostProcessing: boolean;
  }

  /**
   * Protobuf JSON representation for PostProcessingOptions
   */
  export interface AsProtobufJSON {
    spellingCorrection: boolean;
    normalize: boolean;
    config: PostProcessing.AsProtobufJSON | null;
    llmPostProcessing: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.Transcription
 */
export class Transcription implements GrpcMessage {
  static id = 'ondewo.s2t.Transcription';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Transcription();
    Transcription.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Transcription) {
    _instance.transcription = _instance.transcription || '';
    _instance.confidenceScore = _instance.confidenceScore || 0;
    _instance.words = _instance.words || [];
    _instance.alternatives = _instance.alternatives || [];
    _instance.detectedLanguage = _instance.detectedLanguage || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Transcription,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.transcription = _reader.readString();
          break;
        case 2:
          _instance.confidenceScore = _reader.readFloat();
          break;
        case 3:
          const messageInitializer3 = new WordDetail();
          _reader.readMessage(
            messageInitializer3,
            WordDetail.deserializeBinaryFromReader
          );
          (_instance.words = _instance.words || []).push(messageInitializer3);
          break;
        case 4:
          const messageInitializer4 = new TranscriptionAlternative();
          _reader.readMessage(
            messageInitializer4,
            TranscriptionAlternative.deserializeBinaryFromReader
          );
          (_instance.alternatives = _instance.alternatives || []).push(
            messageInitializer4
          );
          break;
        case 20:
          _instance.detectedLanguage = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    Transcription.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: Transcription,
    _writer: BinaryWriter
  ) {
    if (_instance.transcription) {
      _writer.writeString(1, _instance.transcription);
    }
    if (_instance.confidenceScore) {
      _writer.writeFloat(2, _instance.confidenceScore);
    }
    if (_instance.words && _instance.words.length) {
      _writer.writeRepeatedMessage(
        3,
        _instance.words as any,
        WordDetail.serializeBinaryToWriter
      );
    }
    if (_instance.alternatives && _instance.alternatives.length) {
      _writer.writeRepeatedMessage(
        4,
        _instance.alternatives as any,
        TranscriptionAlternative.serializeBinaryToWriter
      );
    }
    if (_instance.detectedLanguage) {
      _writer.writeString(20, _instance.detectedLanguage);
    }
  }

  private _transcription: string;
  private _confidenceScore: number;
  private _words?: WordDetail[];
  private _alternatives?: TranscriptionAlternative[];
  private _detectedLanguage: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Transcription to deeply clone from
   */
  constructor(_value?: RecursivePartial<Transcription.AsObject>) {
    _value = _value || {};
    this.transcription = _value.transcription;
    this.confidenceScore = _value.confidenceScore;
    this.words = (_value.words || []).map(m => new WordDetail(m));
    this.alternatives = (_value.alternatives || []).map(
      m => new TranscriptionAlternative(m)
    );
    this.detectedLanguage = _value.detectedLanguage;
    Transcription.refineValues(this);
  }
  get transcription(): string {
    return this._transcription;
  }
  set transcription(value: string) {
    this._transcription = value;
  }
  get confidenceScore(): number {
    return this._confidenceScore;
  }
  set confidenceScore(value: number) {
    this._confidenceScore = value;
  }
  get words(): WordDetail[] | undefined {
    return this._words;
  }
  set words(value: WordDetail[] | undefined) {
    this._words = value;
  }
  get alternatives(): TranscriptionAlternative[] | undefined {
    return this._alternatives;
  }
  set alternatives(value: TranscriptionAlternative[] | undefined) {
    this._alternatives = value;
  }
  get detectedLanguage(): string {
    return this._detectedLanguage;
  }
  set detectedLanguage(value: string) {
    this._detectedLanguage = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Transcription.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Transcription.AsObject {
    return {
      transcription: this.transcription,
      confidenceScore: this.confidenceScore,
      words: (this.words || []).map(m => m.toObject()),
      alternatives: (this.alternatives || []).map(m => m.toObject()),
      detectedLanguage: this.detectedLanguage
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Transcription.AsProtobufJSON {
    return {
      transcription: this.transcription,
      confidenceScore: this.confidenceScore,
      words: (this.words || []).map(m => m.toProtobufJSON(options)),
      alternatives: (this.alternatives || []).map(m =>
        m.toProtobufJSON(options)
      ),
      detectedLanguage: this.detectedLanguage
    };
  }
}
export module Transcription {
  /**
   * Standard JavaScript object representation for Transcription
   */
  export interface AsObject {
    transcription: string;
    confidenceScore: number;
    words?: WordDetail.AsObject[];
    alternatives?: TranscriptionAlternative.AsObject[];
    detectedLanguage: string;
  }

  /**
   * Protobuf JSON representation for Transcription
   */
  export interface AsProtobufJSON {
    transcription: string;
    confidenceScore: number;
    words: WordDetail.AsProtobufJSON[] | null;
    alternatives: TranscriptionAlternative.AsProtobufJSON[] | null;
    detectedLanguage: string;
  }
}

/**
 * Message implementation for ondewo.s2t.TranscriptionAlternative
 */
export class TranscriptionAlternative implements GrpcMessage {
  static id = 'ondewo.s2t.TranscriptionAlternative';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TranscriptionAlternative();
    TranscriptionAlternative.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TranscriptionAlternative) {
    _instance.transcript = _instance.transcript || '';
    _instance.confidence = _instance.confidence || 0;
    _instance.words = _instance.words || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TranscriptionAlternative,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.transcript = _reader.readString();
          break;
        case 2:
          _instance.confidence = _reader.readFloat();
          break;
        case 3:
          const messageInitializer3 = new WordDetail();
          _reader.readMessage(
            messageInitializer3,
            WordDetail.deserializeBinaryFromReader
          );
          (_instance.words = _instance.words || []).push(messageInitializer3);
          break;
        default:
          _reader.skipField();
      }
    }

    TranscriptionAlternative.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TranscriptionAlternative,
    _writer: BinaryWriter
  ) {
    if (_instance.transcript) {
      _writer.writeString(1, _instance.transcript);
    }
    if (_instance.confidence) {
      _writer.writeFloat(2, _instance.confidence);
    }
    if (_instance.words && _instance.words.length) {
      _writer.writeRepeatedMessage(
        3,
        _instance.words as any,
        WordDetail.serializeBinaryToWriter
      );
    }
  }

  private _transcript: string;
  private _confidence: number;
  private _words?: WordDetail[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TranscriptionAlternative to deeply clone from
   */
  constructor(_value?: RecursivePartial<TranscriptionAlternative.AsObject>) {
    _value = _value || {};
    this.transcript = _value.transcript;
    this.confidence = _value.confidence;
    this.words = (_value.words || []).map(m => new WordDetail(m));
    TranscriptionAlternative.refineValues(this);
  }
  get transcript(): string {
    return this._transcript;
  }
  set transcript(value: string) {
    this._transcript = value;
  }
  get confidence(): number {
    return this._confidence;
  }
  set confidence(value: number) {
    this._confidence = value;
  }
  get words(): WordDetail[] | undefined {
    return this._words;
  }
  set words(value: WordDetail[] | undefined) {
    this._words = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TranscriptionAlternative.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TranscriptionAlternative.AsObject {
    return {
      transcript: this.transcript,
      confidence: this.confidence,
      words: (this.words || []).map(m => m.toObject())
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TranscriptionAlternative.AsProtobufJSON {
    return {
      transcript: this.transcript,
      confidence: this.confidence,
      words: (this.words || []).map(m => m.toProtobufJSON(options))
    };
  }
}
export module TranscriptionAlternative {
  /**
   * Standard JavaScript object representation for TranscriptionAlternative
   */
  export interface AsObject {
    transcript: string;
    confidence: number;
    words?: WordDetail.AsObject[];
  }

  /**
   * Protobuf JSON representation for TranscriptionAlternative
   */
  export interface AsProtobufJSON {
    transcript: string;
    confidence: number;
    words: WordDetail.AsProtobufJSON[] | null;
  }
}

/**
 * Message implementation for ondewo.s2t.WordDetail
 */
export class WordDetail implements GrpcMessage {
  static id = 'ondewo.s2t.WordDetail';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new WordDetail();
    WordDetail.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: WordDetail) {
    _instance.startTime = _instance.startTime || 0;
    _instance.endTime = _instance.endTime || 0;
    _instance.word = _instance.word || '';
    _instance.confidence = _instance.confidence || 0;
    _instance.wordAlternatives = _instance.wordAlternatives || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: WordDetail,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.startTime = _reader.readFloat();
          break;
        case 2:
          _instance.endTime = _reader.readFloat();
          break;
        case 3:
          _instance.word = _reader.readString();
          break;
        case 4:
          _instance.confidence = _reader.readFloat();
          break;
        case 5:
          const messageInitializer5 = new WordAlternative();
          _reader.readMessage(
            messageInitializer5,
            WordAlternative.deserializeBinaryFromReader
          );
          (_instance.wordAlternatives = _instance.wordAlternatives || []).push(
            messageInitializer5
          );
          break;
        default:
          _reader.skipField();
      }
    }

    WordDetail.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: WordDetail, _writer: BinaryWriter) {
    if (_instance.startTime) {
      _writer.writeFloat(1, _instance.startTime);
    }
    if (_instance.endTime) {
      _writer.writeFloat(2, _instance.endTime);
    }
    if (_instance.word) {
      _writer.writeString(3, _instance.word);
    }
    if (_instance.confidence) {
      _writer.writeFloat(4, _instance.confidence);
    }
    if (_instance.wordAlternatives && _instance.wordAlternatives.length) {
      _writer.writeRepeatedMessage(
        5,
        _instance.wordAlternatives as any,
        WordAlternative.serializeBinaryToWriter
      );
    }
  }

  private _startTime: number;
  private _endTime: number;
  private _word: string;
  private _confidence: number;
  private _wordAlternatives?: WordAlternative[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of WordDetail to deeply clone from
   */
  constructor(_value?: RecursivePartial<WordDetail.AsObject>) {
    _value = _value || {};
    this.startTime = _value.startTime;
    this.endTime = _value.endTime;
    this.word = _value.word;
    this.confidence = _value.confidence;
    this.wordAlternatives = (_value.wordAlternatives || []).map(
      m => new WordAlternative(m)
    );
    WordDetail.refineValues(this);
  }
  get startTime(): number {
    return this._startTime;
  }
  set startTime(value: number) {
    this._startTime = value;
  }
  get endTime(): number {
    return this._endTime;
  }
  set endTime(value: number) {
    this._endTime = value;
  }
  get word(): string {
    return this._word;
  }
  set word(value: string) {
    this._word = value;
  }
  get confidence(): number {
    return this._confidence;
  }
  set confidence(value: number) {
    this._confidence = value;
  }
  get wordAlternatives(): WordAlternative[] | undefined {
    return this._wordAlternatives;
  }
  set wordAlternatives(value: WordAlternative[] | undefined) {
    this._wordAlternatives = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    WordDetail.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): WordDetail.AsObject {
    return {
      startTime: this.startTime,
      endTime: this.endTime,
      word: this.word,
      confidence: this.confidence,
      wordAlternatives: (this.wordAlternatives || []).map(m => m.toObject())
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): WordDetail.AsProtobufJSON {
    return {
      startTime: this.startTime,
      endTime: this.endTime,
      word: this.word,
      confidence: this.confidence,
      wordAlternatives: (this.wordAlternatives || []).map(m =>
        m.toProtobufJSON(options)
      )
    };
  }
}
export module WordDetail {
  /**
   * Standard JavaScript object representation for WordDetail
   */
  export interface AsObject {
    startTime: number;
    endTime: number;
    word: string;
    confidence: number;
    wordAlternatives?: WordAlternative.AsObject[];
  }

  /**
   * Protobuf JSON representation for WordDetail
   */
  export interface AsProtobufJSON {
    startTime: number;
    endTime: number;
    word: string;
    confidence: number;
    wordAlternatives: WordAlternative.AsProtobufJSON[] | null;
  }
}

/**
 * Message implementation for ondewo.s2t.WordAlternative
 */
export class WordAlternative implements GrpcMessage {
  static id = 'ondewo.s2t.WordAlternative';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new WordAlternative();
    WordAlternative.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: WordAlternative) {
    _instance.word = _instance.word || '';
    _instance.confidence = _instance.confidence || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: WordAlternative,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.word = _reader.readString();
          break;
        case 2:
          _instance.confidence = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    WordAlternative.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: WordAlternative,
    _writer: BinaryWriter
  ) {
    if (_instance.word) {
      _writer.writeString(1, _instance.word);
    }
    if (_instance.confidence) {
      _writer.writeFloat(2, _instance.confidence);
    }
  }

  private _word: string;
  private _confidence: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of WordAlternative to deeply clone from
   */
  constructor(_value?: RecursivePartial<WordAlternative.AsObject>) {
    _value = _value || {};
    this.word = _value.word;
    this.confidence = _value.confidence;
    WordAlternative.refineValues(this);
  }
  get word(): string {
    return this._word;
  }
  set word(value: string) {
    this._word = value;
  }
  get confidence(): number {
    return this._confidence;
  }
  set confidence(value: number) {
    this._confidence = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    WordAlternative.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): WordAlternative.AsObject {
    return {
      word: this.word,
      confidence: this.confidence
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): WordAlternative.AsProtobufJSON {
    return {
      word: this.word,
      confidence: this.confidence
    };
  }
}
export module WordAlternative {
  /**
   * Standard JavaScript object representation for WordAlternative
   */
  export interface AsObject {
    word: string;
    confidence: number;
  }

  /**
   * Protobuf JSON representation for WordAlternative
   */
  export interface AsProtobufJSON {
    word: string;
    confidence: number;
  }
}

/**
 * Message implementation for ondewo.s2t.TranscribeStreamRequest
 */
export class TranscribeStreamRequest implements GrpcMessage {
  static id = 'ondewo.s2t.TranscribeStreamRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TranscribeStreamRequest();
    TranscribeStreamRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TranscribeStreamRequest) {
    _instance.audioChunk = _instance.audioChunk || new Uint8Array();
    _instance.endOfStream = _instance.endOfStream || false;
    _instance.config = _instance.config || undefined;
    _instance.muteAudio = _instance.muteAudio || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TranscribeStreamRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.audioChunk = _reader.readBytes();
          break;
        case 2:
          _instance.endOfStream = _reader.readBool();
          break;
        case 3:
          _instance.config = new TranscribeRequestConfig();
          _reader.readMessage(
            _instance.config,
            TranscribeRequestConfig.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.muteAudio = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    TranscribeStreamRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TranscribeStreamRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.audioChunk && _instance.audioChunk.length) {
      _writer.writeBytes(1, _instance.audioChunk);
    }
    if (_instance.endOfStream) {
      _writer.writeBool(2, _instance.endOfStream);
    }
    if (_instance.config) {
      _writer.writeMessage(
        3,
        _instance.config as any,
        TranscribeRequestConfig.serializeBinaryToWriter
      );
    }
    if (_instance.muteAudio) {
      _writer.writeBool(4, _instance.muteAudio);
    }
  }

  private _audioChunk: Uint8Array;
  private _endOfStream: boolean;
  private _config?: TranscribeRequestConfig;
  private _muteAudio: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TranscribeStreamRequest to deeply clone from
   */
  constructor(_value?: RecursivePartial<TranscribeStreamRequest.AsObject>) {
    _value = _value || {};
    this.audioChunk = _value.audioChunk;
    this.endOfStream = _value.endOfStream;
    this.config = _value.config
      ? new TranscribeRequestConfig(_value.config)
      : undefined;
    this.muteAudio = _value.muteAudio;
    TranscribeStreamRequest.refineValues(this);
  }
  get audioChunk(): Uint8Array {
    return this._audioChunk;
  }
  set audioChunk(value: Uint8Array) {
    this._audioChunk = value;
  }
  get endOfStream(): boolean {
    return this._endOfStream;
  }
  set endOfStream(value: boolean) {
    this._endOfStream = value;
  }
  get config(): TranscribeRequestConfig | undefined {
    return this._config;
  }
  set config(value: TranscribeRequestConfig | undefined) {
    this._config = value;
  }
  get muteAudio(): boolean {
    return this._muteAudio;
  }
  set muteAudio(value: boolean) {
    this._muteAudio = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TranscribeStreamRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TranscribeStreamRequest.AsObject {
    return {
      audioChunk: this.audioChunk
        ? this.audioChunk.subarray(0)
        : new Uint8Array(),
      endOfStream: this.endOfStream,
      config: this.config ? this.config.toObject() : undefined,
      muteAudio: this.muteAudio
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TranscribeStreamRequest.AsProtobufJSON {
    return {
      audioChunk: this.audioChunk ? uint8ArrayToBase64(this.audioChunk) : '',
      endOfStream: this.endOfStream,
      config: this.config ? this.config.toProtobufJSON(options) : null,
      muteAudio: this.muteAudio
    };
  }
}
export module TranscribeStreamRequest {
  /**
   * Standard JavaScript object representation for TranscribeStreamRequest
   */
  export interface AsObject {
    audioChunk: Uint8Array;
    endOfStream: boolean;
    config?: TranscribeRequestConfig.AsObject;
    muteAudio: boolean;
  }

  /**
   * Protobuf JSON representation for TranscribeStreamRequest
   */
  export interface AsProtobufJSON {
    audioChunk: string;
    endOfStream: boolean;
    config: TranscribeRequestConfig.AsProtobufJSON | null;
    muteAudio: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.TranscribeStreamResponse
 */
export class TranscribeStreamResponse implements GrpcMessage {
  static id = 'ondewo.s2t.TranscribeStreamResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TranscribeStreamResponse();
    TranscribeStreamResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TranscribeStreamResponse) {
    _instance.transcriptions = _instance.transcriptions || [];
    _instance.time = _instance.time || 0;
    _instance.final = _instance.final || false;
    _instance.returnAudio = _instance.returnAudio || false;
    _instance.audio = _instance.audio || new Uint8Array();
    _instance.utteranceStart = _instance.utteranceStart || false;
    _instance.audioUuid = _instance.audioUuid || '';
    _instance.endOfSpeechCandidate = _instance.endOfSpeechCandidate || false;
    _instance.turnDecision = _instance.turnDecision || undefined;
    _instance.processingMetrics = _instance.processingMetrics || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TranscribeStreamResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          const messageInitializer1 = new Transcription();
          _reader.readMessage(
            messageInitializer1,
            Transcription.deserializeBinaryFromReader
          );
          (_instance.transcriptions = _instance.transcriptions || []).push(
            messageInitializer1
          );
          break;
        case 2:
          _instance.time = _reader.readFloat();
          break;
        case 3:
          _instance.final = _reader.readBool();
          break;
        case 4:
          _instance.returnAudio = _reader.readBool();
          break;
        case 5:
          _instance.audio = _reader.readBytes();
          break;
        case 6:
          _instance.utteranceStart = _reader.readBool();
          break;
        case 7:
          _instance.audioUuid = _reader.readString();
          break;
        case 9:
          _instance.endOfSpeechCandidate = _reader.readBool();
          break;
        case 10:
          _instance.turnDecision = new TurnDecision();
          _reader.readMessage(
            _instance.turnDecision,
            TurnDecision.deserializeBinaryFromReader
          );
          break;
        case 11:
          _instance.processingMetrics = new ProcessingMetrics();
          _reader.readMessage(
            _instance.processingMetrics,
            ProcessingMetrics.deserializeBinaryFromReader
          );
          break;
        case 8:
          _instance.config = new TranscribeRequestConfig();
          _reader.readMessage(
            _instance.config,
            TranscribeRequestConfig.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    TranscribeStreamResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TranscribeStreamResponse,
    _writer: BinaryWriter
  ) {
    if (_instance.transcriptions && _instance.transcriptions.length) {
      _writer.writeRepeatedMessage(
        1,
        _instance.transcriptions as any,
        Transcription.serializeBinaryToWriter
      );
    }
    if (_instance.time) {
      _writer.writeFloat(2, _instance.time);
    }
    if (_instance.final) {
      _writer.writeBool(3, _instance.final);
    }
    if (_instance.returnAudio) {
      _writer.writeBool(4, _instance.returnAudio);
    }
    if (_instance.audio && _instance.audio.length) {
      _writer.writeBytes(5, _instance.audio);
    }
    if (_instance.utteranceStart) {
      _writer.writeBool(6, _instance.utteranceStart);
    }
    if (_instance.audioUuid) {
      _writer.writeString(7, _instance.audioUuid);
    }
    if (_instance.endOfSpeechCandidate) {
      _writer.writeBool(9, _instance.endOfSpeechCandidate);
    }
    if (_instance.turnDecision) {
      _writer.writeMessage(
        10,
        _instance.turnDecision as any,
        TurnDecision.serializeBinaryToWriter
      );
    }
    if (_instance.processingMetrics) {
      _writer.writeMessage(
        11,
        _instance.processingMetrics as any,
        ProcessingMetrics.serializeBinaryToWriter
      );
    }
    if (_instance.config) {
      _writer.writeMessage(
        8,
        _instance.config as any,
        TranscribeRequestConfig.serializeBinaryToWriter
      );
    }
  }

  private _transcriptions?: Transcription[];
  private _time: number;
  private _final: boolean;
  private _returnAudio: boolean;
  private _audio: Uint8Array;
  private _utteranceStart: boolean;
  private _audioUuid: string;
  private _endOfSpeechCandidate: boolean;
  private _turnDecision?: TurnDecision;
  private _processingMetrics?: ProcessingMetrics;
  private _config?: TranscribeRequestConfig;

  private _oneofConfig: TranscribeStreamResponse.OneofConfigCase =
    TranscribeStreamResponse.OneofConfigCase.none;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TranscribeStreamResponse to deeply clone from
   */
  constructor(_value?: RecursivePartial<TranscribeStreamResponse.AsObject>) {
    _value = _value || {};
    this.transcriptions = (_value.transcriptions || []).map(
      m => new Transcription(m)
    );
    this.time = _value.time;
    this.final = _value.final;
    this.returnAudio = _value.returnAudio;
    this.audio = _value.audio;
    this.utteranceStart = _value.utteranceStart;
    this.audioUuid = _value.audioUuid;
    this.endOfSpeechCandidate = _value.endOfSpeechCandidate;
    this.turnDecision = _value.turnDecision
      ? new TurnDecision(_value.turnDecision)
      : undefined;
    this.processingMetrics = _value.processingMetrics
      ? new ProcessingMetrics(_value.processingMetrics)
      : undefined;
    this.config = _value.config
      ? new TranscribeRequestConfig(_value.config)
      : undefined;
    TranscribeStreamResponse.refineValues(this);
  }
  get transcriptions(): Transcription[] | undefined {
    return this._transcriptions;
  }
  set transcriptions(value: Transcription[] | undefined) {
    this._transcriptions = value;
  }
  get time(): number {
    return this._time;
  }
  set time(value: number) {
    this._time = value;
  }
  get final(): boolean {
    return this._final;
  }
  set final(value: boolean) {
    this._final = value;
  }
  get returnAudio(): boolean {
    return this._returnAudio;
  }
  set returnAudio(value: boolean) {
    this._returnAudio = value;
  }
  get audio(): Uint8Array {
    return this._audio;
  }
  set audio(value: Uint8Array) {
    this._audio = value;
  }
  get utteranceStart(): boolean {
    return this._utteranceStart;
  }
  set utteranceStart(value: boolean) {
    this._utteranceStart = value;
  }
  get audioUuid(): string {
    return this._audioUuid;
  }
  set audioUuid(value: string) {
    this._audioUuid = value;
  }
  get endOfSpeechCandidate(): boolean {
    return this._endOfSpeechCandidate;
  }
  set endOfSpeechCandidate(value: boolean) {
    this._endOfSpeechCandidate = value;
  }
  get turnDecision(): TurnDecision | undefined {
    return this._turnDecision;
  }
  set turnDecision(value: TurnDecision | undefined) {
    this._turnDecision = value;
  }
  get processingMetrics(): ProcessingMetrics | undefined {
    return this._processingMetrics;
  }
  set processingMetrics(value: ProcessingMetrics | undefined) {
    this._processingMetrics = value;
  }
  get config(): TranscribeRequestConfig | undefined {
    return this._config;
  }
  set config(value: TranscribeRequestConfig | undefined) {
    if (value !== undefined && value !== null) {
      this._oneofConfig = TranscribeStreamResponse.OneofConfigCase.config;
    }
    this._config = value;
  }
  get oneofConfig() {
    return this._oneofConfig;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TranscribeStreamResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TranscribeStreamResponse.AsObject {
    return {
      transcriptions: (this.transcriptions || []).map(m => m.toObject()),
      time: this.time,
      final: this.final,
      returnAudio: this.returnAudio,
      audio: this.audio ? this.audio.subarray(0) : new Uint8Array(),
      utteranceStart: this.utteranceStart,
      audioUuid: this.audioUuid,
      endOfSpeechCandidate: this.endOfSpeechCandidate,
      turnDecision: this.turnDecision
        ? this.turnDecision.toObject()
        : undefined,
      processingMetrics: this.processingMetrics
        ? this.processingMetrics.toObject()
        : undefined,
      config: this.config ? this.config.toObject() : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TranscribeStreamResponse.AsProtobufJSON {
    return {
      transcriptions: (this.transcriptions || []).map(m =>
        m.toProtobufJSON(options)
      ),
      time: this.time,
      final: this.final,
      returnAudio: this.returnAudio,
      audio: this.audio ? uint8ArrayToBase64(this.audio) : '',
      utteranceStart: this.utteranceStart,
      audioUuid: this.audioUuid,
      endOfSpeechCandidate: this.endOfSpeechCandidate,
      turnDecision: this.turnDecision
        ? this.turnDecision.toProtobufJSON(options)
        : null,
      processingMetrics: this.processingMetrics
        ? this.processingMetrics.toProtobufJSON(options)
        : null,
      config: this.config ? this.config.toProtobufJSON(options) : null
    };
  }
}
export module TranscribeStreamResponse {
  /**
   * Standard JavaScript object representation for TranscribeStreamResponse
   */
  export interface AsObject {
    transcriptions?: Transcription.AsObject[];
    time: number;
    final: boolean;
    returnAudio: boolean;
    audio: Uint8Array;
    utteranceStart: boolean;
    audioUuid: string;
    endOfSpeechCandidate: boolean;
    turnDecision?: TurnDecision.AsObject;
    processingMetrics?: ProcessingMetrics.AsObject;
    config?: TranscribeRequestConfig.AsObject;
  }

  /**
   * Protobuf JSON representation for TranscribeStreamResponse
   */
  export interface AsProtobufJSON {
    transcriptions: Transcription.AsProtobufJSON[] | null;
    time: number;
    final: boolean;
    returnAudio: boolean;
    audio: string;
    utteranceStart: boolean;
    audioUuid: string;
    endOfSpeechCandidate: boolean;
    turnDecision: TurnDecision.AsProtobufJSON | null;
    processingMetrics: ProcessingMetrics.AsProtobufJSON | null;
    config: TranscribeRequestConfig.AsProtobufJSON | null;
  }
  export enum OneofConfigCase {
    none = 0,
    config = 1
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDecision
 */
export class TurnDecision implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDecision';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDecision();
    TurnDecision.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDecision) {
    _instance.outcome = _instance.outcome || 0;
    _instance.turnDetector = _instance.turnDetector || 0;
    _instance.silenceSeconds = _instance.silenceSeconds || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDecision,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.outcome = _reader.readEnum();
          break;
        case 2:
          _instance.turnDetector = _reader.readEnum();
          break;
        case 3:
          _instance.endOfTurnProbability = _reader.readFloat();
          break;
        case 4:
          _instance.endOfTurnProbabilityThreshold = _reader.readFloat();
          break;
        case 5:
          _instance.silenceSeconds = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDecision.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDecision,
    _writer: BinaryWriter
  ) {
    if (_instance.outcome) {
      _writer.writeEnum(1, _instance.outcome);
    }
    if (_instance.turnDetector) {
      _writer.writeEnum(2, _instance.turnDetector);
    }
    if (
      _instance.endOfTurnProbability !== undefined &&
      _instance.endOfTurnProbability !== null
    ) {
      _writer.writeFloat(3, _instance.endOfTurnProbability);
    }
    if (
      _instance.endOfTurnProbabilityThreshold !== undefined &&
      _instance.endOfTurnProbabilityThreshold !== null
    ) {
      _writer.writeFloat(4, _instance.endOfTurnProbabilityThreshold);
    }
    if (_instance.silenceSeconds) {
      _writer.writeFloat(5, _instance.silenceSeconds);
    }
  }

  private _outcome: TurnDecision.Outcome;
  private _turnDetector: TurnDecision.TurnDetector;
  private _endOfTurnProbability: number;
  private _endOfTurnProbabilityThreshold: number;
  private _silenceSeconds: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDecision to deeply clone from
   */
  constructor(_value?: RecursivePartial<TurnDecision.AsObject>) {
    _value = _value || {};
    this.outcome = _value.outcome;
    this.turnDetector = _value.turnDetector;
    this.endOfTurnProbability = _value.endOfTurnProbability;
    this.endOfTurnProbabilityThreshold = _value.endOfTurnProbabilityThreshold;
    this.silenceSeconds = _value.silenceSeconds;
    TurnDecision.refineValues(this);
  }
  get outcome(): TurnDecision.Outcome {
    return this._outcome;
  }
  set outcome(value: TurnDecision.Outcome) {
    this._outcome = value;
  }
  get turnDetector(): TurnDecision.TurnDetector {
    return this._turnDetector;
  }
  set turnDetector(value: TurnDecision.TurnDetector) {
    this._turnDetector = value;
  }
  get endOfTurnProbability(): number {
    return this._endOfTurnProbability;
  }
  set endOfTurnProbability(value: number) {
    this._endOfTurnProbability = value;
  }
  get endOfTurnProbabilityThreshold(): number {
    return this._endOfTurnProbabilityThreshold;
  }
  set endOfTurnProbabilityThreshold(value: number) {
    this._endOfTurnProbabilityThreshold = value;
  }
  get silenceSeconds(): number {
    return this._silenceSeconds;
  }
  set silenceSeconds(value: number) {
    this._silenceSeconds = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDecision.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDecision.AsObject {
    return {
      outcome: this.outcome,
      turnDetector: this.turnDetector,
      endOfTurnProbability: this.endOfTurnProbability,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold,
      silenceSeconds: this.silenceSeconds
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDecision.AsProtobufJSON {
    return {
      outcome:
        TurnDecision.Outcome[
          this.outcome === null || this.outcome === undefined ? 0 : this.outcome
        ],
      turnDetector:
        TurnDecision.TurnDetector[
          this.turnDetector === null || this.turnDetector === undefined
            ? 0
            : this.turnDetector
        ],
      endOfTurnProbability: this.endOfTurnProbability,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold,
      silenceSeconds: this.silenceSeconds
    };
  }
}
export module TurnDecision {
  /**
   * Standard JavaScript object representation for TurnDecision
   */
  export interface AsObject {
    outcome: TurnDecision.Outcome;
    turnDetector: TurnDecision.TurnDetector;
    endOfTurnProbability: number;
    endOfTurnProbabilityThreshold: number;
    silenceSeconds: number;
  }

  /**
   * Protobuf JSON representation for TurnDecision
   */
  export interface AsProtobufJSON {
    outcome: string;
    turnDetector: string;
    endOfTurnProbability: number;
    endOfTurnProbabilityThreshold: number;
    silenceSeconds: number;
  }
  export enum Outcome {
    OUTCOME_UNSPECIFIED = 0,
    OUTCOME_NOT_FINISHED = 1,
    OUTCOME_NO_VERDICT = 2,
    OUTCOME_DICTATION_GUARD = 3,
    OUTCOME_HOLD_UNCERTAIN = 4,
    OUTCOME_HOLD_MIN_DELAY = 5,
    OUTCOME_FINISHED = 6,
    OUTCOME_HOLD_ELAPSED = 7,
    OUTCOME_SILENCE_LIMIT = 8,
    OUTCOME_END_OF_SPEECH = 9,
    OUTCOME_MAX_UTTERANCE_DURATION = 10,
    OUTCOME_END_OF_STREAM = 11
  }
  export enum TurnDetector {
    TURN_DETECTOR_UNSPECIFIED = 0,
    TURN_DETECTOR_CHAT_LLM = 1,
    TURN_DETECTOR_END_OF_UTTERANCE_LLM = 2,
    TURN_DETECTOR_ONDEWO_DE = 3,
    TURN_DETECTOR_ONDEWO_DE_FUSION = 4,
    TURN_DETECTOR_PIPECAT_SMART_TURN = 5
  }
}

/**
 * Message implementation for ondewo.s2t.TranscribeFileRequest
 */
export class TranscribeFileRequest implements GrpcMessage {
  static id = 'ondewo.s2t.TranscribeFileRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TranscribeFileRequest();
    TranscribeFileRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TranscribeFileRequest) {
    _instance.audioFile = _instance.audioFile || new Uint8Array();
    _instance.config = _instance.config || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TranscribeFileRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.audioFile = _reader.readBytes();
          break;
        case 2:
          _instance.config = new TranscribeRequestConfig();
          _reader.readMessage(
            _instance.config,
            TranscribeRequestConfig.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    TranscribeFileRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TranscribeFileRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.audioFile && _instance.audioFile.length) {
      _writer.writeBytes(1, _instance.audioFile);
    }
    if (_instance.config) {
      _writer.writeMessage(
        2,
        _instance.config as any,
        TranscribeRequestConfig.serializeBinaryToWriter
      );
    }
  }

  private _audioFile: Uint8Array;
  private _config?: TranscribeRequestConfig;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TranscribeFileRequest to deeply clone from
   */
  constructor(_value?: RecursivePartial<TranscribeFileRequest.AsObject>) {
    _value = _value || {};
    this.audioFile = _value.audioFile;
    this.config = _value.config
      ? new TranscribeRequestConfig(_value.config)
      : undefined;
    TranscribeFileRequest.refineValues(this);
  }
  get audioFile(): Uint8Array {
    return this._audioFile;
  }
  set audioFile(value: Uint8Array) {
    this._audioFile = value;
  }
  get config(): TranscribeRequestConfig | undefined {
    return this._config;
  }
  set config(value: TranscribeRequestConfig | undefined) {
    this._config = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TranscribeFileRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TranscribeFileRequest.AsObject {
    return {
      audioFile: this.audioFile ? this.audioFile.subarray(0) : new Uint8Array(),
      config: this.config ? this.config.toObject() : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TranscribeFileRequest.AsProtobufJSON {
    return {
      audioFile: this.audioFile ? uint8ArrayToBase64(this.audioFile) : '',
      config: this.config ? this.config.toProtobufJSON(options) : null
    };
  }
}
export module TranscribeFileRequest {
  /**
   * Standard JavaScript object representation for TranscribeFileRequest
   */
  export interface AsObject {
    audioFile: Uint8Array;
    config?: TranscribeRequestConfig.AsObject;
  }

  /**
   * Protobuf JSON representation for TranscribeFileRequest
   */
  export interface AsProtobufJSON {
    audioFile: string;
    config: TranscribeRequestConfig.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.TranscribeFileResponse
 */
export class TranscribeFileResponse implements GrpcMessage {
  static id = 'ondewo.s2t.TranscribeFileResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TranscribeFileResponse();
    TranscribeFileResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TranscribeFileResponse) {
    _instance.transcriptions = _instance.transcriptions || [];
    _instance.time = _instance.time || 0;
    _instance.audioUuid = _instance.audioUuid || '';
    _instance.processingMetrics = _instance.processingMetrics || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TranscribeFileResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          const messageInitializer1 = new Transcription();
          _reader.readMessage(
            messageInitializer1,
            Transcription.deserializeBinaryFromReader
          );
          (_instance.transcriptions = _instance.transcriptions || []).push(
            messageInitializer1
          );
          break;
        case 2:
          _instance.time = _reader.readFloat();
          break;
        case 3:
          _instance.audioUuid = _reader.readString();
          break;
        case 4:
          _instance.processingMetrics = new ProcessingMetrics();
          _reader.readMessage(
            _instance.processingMetrics,
            ProcessingMetrics.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    TranscribeFileResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TranscribeFileResponse,
    _writer: BinaryWriter
  ) {
    if (_instance.transcriptions && _instance.transcriptions.length) {
      _writer.writeRepeatedMessage(
        1,
        _instance.transcriptions as any,
        Transcription.serializeBinaryToWriter
      );
    }
    if (_instance.time) {
      _writer.writeFloat(2, _instance.time);
    }
    if (_instance.audioUuid) {
      _writer.writeString(3, _instance.audioUuid);
    }
    if (_instance.processingMetrics) {
      _writer.writeMessage(
        4,
        _instance.processingMetrics as any,
        ProcessingMetrics.serializeBinaryToWriter
      );
    }
  }

  private _transcriptions?: Transcription[];
  private _time: number;
  private _audioUuid: string;
  private _processingMetrics?: ProcessingMetrics;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TranscribeFileResponse to deeply clone from
   */
  constructor(_value?: RecursivePartial<TranscribeFileResponse.AsObject>) {
    _value = _value || {};
    this.transcriptions = (_value.transcriptions || []).map(
      m => new Transcription(m)
    );
    this.time = _value.time;
    this.audioUuid = _value.audioUuid;
    this.processingMetrics = _value.processingMetrics
      ? new ProcessingMetrics(_value.processingMetrics)
      : undefined;
    TranscribeFileResponse.refineValues(this);
  }
  get transcriptions(): Transcription[] | undefined {
    return this._transcriptions;
  }
  set transcriptions(value: Transcription[] | undefined) {
    this._transcriptions = value;
  }
  get time(): number {
    return this._time;
  }
  set time(value: number) {
    this._time = value;
  }
  get audioUuid(): string {
    return this._audioUuid;
  }
  set audioUuid(value: string) {
    this._audioUuid = value;
  }
  get processingMetrics(): ProcessingMetrics | undefined {
    return this._processingMetrics;
  }
  set processingMetrics(value: ProcessingMetrics | undefined) {
    this._processingMetrics = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TranscribeFileResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TranscribeFileResponse.AsObject {
    return {
      transcriptions: (this.transcriptions || []).map(m => m.toObject()),
      time: this.time,
      audioUuid: this.audioUuid,
      processingMetrics: this.processingMetrics
        ? this.processingMetrics.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TranscribeFileResponse.AsProtobufJSON {
    return {
      transcriptions: (this.transcriptions || []).map(m =>
        m.toProtobufJSON(options)
      ),
      time: this.time,
      audioUuid: this.audioUuid,
      processingMetrics: this.processingMetrics
        ? this.processingMetrics.toProtobufJSON(options)
        : null
    };
  }
}
export module TranscribeFileResponse {
  /**
   * Standard JavaScript object representation for TranscribeFileResponse
   */
  export interface AsObject {
    transcriptions?: Transcription.AsObject[];
    time: number;
    audioUuid: string;
    processingMetrics?: ProcessingMetrics.AsObject;
  }

  /**
   * Protobuf JSON representation for TranscribeFileResponse
   */
  export interface AsProtobufJSON {
    transcriptions: Transcription.AsProtobufJSON[] | null;
    time: number;
    audioUuid: string;
    processingMetrics: ProcessingMetrics.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.ProcessingMetrics
 */
export class ProcessingMetrics implements GrpcMessage {
  static id = 'ondewo.s2t.ProcessingMetrics';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ProcessingMetrics();
    ProcessingMetrics.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ProcessingMetrics) {
    _instance.steps = _instance.steps || [];
    _instance.droppedSteps = _instance.droppedSteps || 0;
    _instance.audioReceivedSeconds = _instance.audioReceivedSeconds || 0;
    _instance.elapsedSeconds = _instance.elapsedSeconds || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ProcessingMetrics,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          const messageInitializer1 = new ProcessingStep();
          _reader.readMessage(
            messageInitializer1,
            ProcessingStep.deserializeBinaryFromReader
          );
          (_instance.steps = _instance.steps || []).push(messageInitializer1);
          break;
        case 2:
          _instance.droppedSteps = _reader.readInt32();
          break;
        case 3:
          _instance.audioReceivedSeconds = _reader.readDouble();
          break;
        case 4:
          _instance.elapsedSeconds = _reader.readDouble();
          break;
        default:
          _reader.skipField();
      }
    }

    ProcessingMetrics.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ProcessingMetrics,
    _writer: BinaryWriter
  ) {
    if (_instance.steps && _instance.steps.length) {
      _writer.writeRepeatedMessage(
        1,
        _instance.steps as any,
        ProcessingStep.serializeBinaryToWriter
      );
    }
    if (_instance.droppedSteps) {
      _writer.writeInt32(2, _instance.droppedSteps);
    }
    if (_instance.audioReceivedSeconds) {
      _writer.writeDouble(3, _instance.audioReceivedSeconds);
    }
    if (_instance.elapsedSeconds) {
      _writer.writeDouble(4, _instance.elapsedSeconds);
    }
  }

  private _steps?: ProcessingStep[];
  private _droppedSteps: number;
  private _audioReceivedSeconds: number;
  private _elapsedSeconds: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ProcessingMetrics to deeply clone from
   */
  constructor(_value?: RecursivePartial<ProcessingMetrics.AsObject>) {
    _value = _value || {};
    this.steps = (_value.steps || []).map(m => new ProcessingStep(m));
    this.droppedSteps = _value.droppedSteps;
    this.audioReceivedSeconds = _value.audioReceivedSeconds;
    this.elapsedSeconds = _value.elapsedSeconds;
    ProcessingMetrics.refineValues(this);
  }
  get steps(): ProcessingStep[] | undefined {
    return this._steps;
  }
  set steps(value: ProcessingStep[] | undefined) {
    this._steps = value;
  }
  get droppedSteps(): number {
    return this._droppedSteps;
  }
  set droppedSteps(value: number) {
    this._droppedSteps = value;
  }
  get audioReceivedSeconds(): number {
    return this._audioReceivedSeconds;
  }
  set audioReceivedSeconds(value: number) {
    this._audioReceivedSeconds = value;
  }
  get elapsedSeconds(): number {
    return this._elapsedSeconds;
  }
  set elapsedSeconds(value: number) {
    this._elapsedSeconds = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ProcessingMetrics.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ProcessingMetrics.AsObject {
    return {
      steps: (this.steps || []).map(m => m.toObject()),
      droppedSteps: this.droppedSteps,
      audioReceivedSeconds: this.audioReceivedSeconds,
      elapsedSeconds: this.elapsedSeconds
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ProcessingMetrics.AsProtobufJSON {
    return {
      steps: (this.steps || []).map(m => m.toProtobufJSON(options)),
      droppedSteps: this.droppedSteps,
      audioReceivedSeconds: this.audioReceivedSeconds,
      elapsedSeconds: this.elapsedSeconds
    };
  }
}
export module ProcessingMetrics {
  /**
   * Standard JavaScript object representation for ProcessingMetrics
   */
  export interface AsObject {
    steps?: ProcessingStep.AsObject[];
    droppedSteps: number;
    audioReceivedSeconds: number;
    elapsedSeconds: number;
  }

  /**
   * Protobuf JSON representation for ProcessingMetrics
   */
  export interface AsProtobufJSON {
    steps: ProcessingStep.AsProtobufJSON[] | null;
    droppedSteps: number;
    audioReceivedSeconds: number;
    elapsedSeconds: number;
  }
}

/**
 * Message implementation for ondewo.s2t.ProcessingStep
 */
export class ProcessingStep implements GrpcMessage {
  static id = 'ondewo.s2t.ProcessingStep';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ProcessingStep();
    ProcessingStep.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ProcessingStep) {
    _instance.component = _instance.component || '';
    _instance.step = _instance.step || '';
    _instance.streamTimeSeconds = _instance.streamTimeSeconds || 0;
    _instance.startSeconds = _instance.startSeconds || 0;
    _instance.durationMs = _instance.durationMs || 0;
    _instance.decision = _instance.decision || '';
    _instance.details = _instance.details || {};
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ProcessingStep,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.component = _reader.readString();
          break;
        case 2:
          _instance.step = _reader.readString();
          break;
        case 3:
          _instance.streamTimeSeconds = _reader.readDouble();
          break;
        case 4:
          _instance.startSeconds = _reader.readDouble();
          break;
        case 5:
          _instance.durationMs = _reader.readDouble();
          break;
        case 6:
          _instance.score = _reader.readDouble();
          break;
        case 7:
          _instance.threshold = _reader.readDouble();
          break;
        case 8:
          _instance.decision = _reader.readString();
          break;
        case 9:
          const msg_9 = {} as any;
          _reader.readMessage(
            msg_9,
            ProcessingStep.DetailsEntry.deserializeBinaryFromReader
          );
          _instance.details = _instance.details || {};
          _instance.details[msg_9.key] = msg_9.value;
          break;
        default:
          _reader.skipField();
      }
    }

    ProcessingStep.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ProcessingStep,
    _writer: BinaryWriter
  ) {
    if (_instance.component) {
      _writer.writeString(1, _instance.component);
    }
    if (_instance.step) {
      _writer.writeString(2, _instance.step);
    }
    if (_instance.streamTimeSeconds) {
      _writer.writeDouble(3, _instance.streamTimeSeconds);
    }
    if (_instance.startSeconds) {
      _writer.writeDouble(4, _instance.startSeconds);
    }
    if (_instance.durationMs) {
      _writer.writeDouble(5, _instance.durationMs);
    }
    if (_instance.score !== undefined && _instance.score !== null) {
      _writer.writeDouble(6, _instance.score);
    }
    if (_instance.threshold !== undefined && _instance.threshold !== null) {
      _writer.writeDouble(7, _instance.threshold);
    }
    if (_instance.decision) {
      _writer.writeString(8, _instance.decision);
    }
    if (!!_instance.details) {
      const keys_9 = Object.keys(_instance.details as any);

      if (keys_9.length) {
        const repeated_9 = keys_9
          .map(key => ({ key: key, value: (_instance.details as any)[key] }))
          .reduce((r, v) => [...r, v], [] as any[]);

        _writer.writeRepeatedMessage(
          9,
          repeated_9,
          ProcessingStep.DetailsEntry.serializeBinaryToWriter
        );
      }
    }
  }

  private _component: string;
  private _step: string;
  private _streamTimeSeconds: number;
  private _startSeconds: number;
  private _durationMs: number;
  private _score: number;
  private _threshold: number;
  private _decision: string;
  private _details: { [prop: string]: string };

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ProcessingStep to deeply clone from
   */
  constructor(_value?: RecursivePartial<ProcessingStep.AsObject>) {
    _value = _value || {};
    this.component = _value.component;
    this.step = _value.step;
    this.streamTimeSeconds = _value.streamTimeSeconds;
    this.startSeconds = _value.startSeconds;
    this.durationMs = _value.durationMs;
    this.score = _value.score;
    this.threshold = _value.threshold;
    this.decision = _value.decision;
    (this.details = _value!.details
      ? Object.keys(_value!.details).reduce(
          (r, k) => ({ ...r, [k]: _value!.details![k] }),
          {}
        )
      : {}),
      ProcessingStep.refineValues(this);
  }
  get component(): string {
    return this._component;
  }
  set component(value: string) {
    this._component = value;
  }
  get step(): string {
    return this._step;
  }
  set step(value: string) {
    this._step = value;
  }
  get streamTimeSeconds(): number {
    return this._streamTimeSeconds;
  }
  set streamTimeSeconds(value: number) {
    this._streamTimeSeconds = value;
  }
  get startSeconds(): number {
    return this._startSeconds;
  }
  set startSeconds(value: number) {
    this._startSeconds = value;
  }
  get durationMs(): number {
    return this._durationMs;
  }
  set durationMs(value: number) {
    this._durationMs = value;
  }
  get score(): number {
    return this._score;
  }
  set score(value: number) {
    this._score = value;
  }
  get threshold(): number {
    return this._threshold;
  }
  set threshold(value: number) {
    this._threshold = value;
  }
  get decision(): string {
    return this._decision;
  }
  set decision(value: string) {
    this._decision = value;
  }
  get details(): { [prop: string]: string } {
    return this._details;
  }
  set details(value: { [prop: string]: string }) {
    this._details = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ProcessingStep.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ProcessingStep.AsObject {
    return {
      component: this.component,
      step: this.step,
      streamTimeSeconds: this.streamTimeSeconds,
      startSeconds: this.startSeconds,
      durationMs: this.durationMs,
      score: this.score,
      threshold: this.threshold,
      decision: this.decision,
      details: this.details
        ? Object.keys(this.details).reduce(
            (r, k) => ({ ...r, [k]: this.details![k] }),
            {}
          )
        : {}
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ProcessingStep.AsProtobufJSON {
    return {
      component: this.component,
      step: this.step,
      streamTimeSeconds: this.streamTimeSeconds,
      startSeconds: this.startSeconds,
      durationMs: this.durationMs,
      score: this.score,
      threshold: this.threshold,
      decision: this.decision,
      details: this.details
        ? Object.keys(this.details).reduce(
            (r, k) => ({ ...r, [k]: this.details![k] }),
            {}
          )
        : {}
    };
  }
}
export module ProcessingStep {
  /**
   * Standard JavaScript object representation for ProcessingStep
   */
  export interface AsObject {
    component: string;
    step: string;
    streamTimeSeconds: number;
    startSeconds: number;
    durationMs: number;
    score: number;
    threshold: number;
    decision: string;
    details: { [prop: string]: string };
  }

  /**
   * Protobuf JSON representation for ProcessingStep
   */
  export interface AsProtobufJSON {
    component: string;
    step: string;
    streamTimeSeconds: number;
    startSeconds: number;
    durationMs: number;
    score: number;
    threshold: number;
    decision: string;
    details: { [prop: string]: string };
  }

  /**
   * Message implementation for ondewo.s2t.ProcessingStep.DetailsEntry
   */
  export class DetailsEntry implements GrpcMessage {
    static id = 'ondewo.s2t.ProcessingStep.DetailsEntry';

    /**
     * Deserialize binary data to message
     * @param instance message instance
     */
    static deserializeBinary(bytes: ByteSource) {
      const instance = new DetailsEntry();
      DetailsEntry.deserializeBinaryFromReader(
        instance,
        new BinaryReader(bytes)
      );
      return instance;
    }

    /**
     * Check all the properties and set default protobuf values if necessary
     * @param _instance message instance
     */
    static refineValues(_instance: DetailsEntry) {
      _instance.key = _instance.key || '';
      _instance.value = _instance.value || '';
    }

    /**
     * Deserializes / reads binary message into message instance using provided binary reader
     * @param _instance message instance
     * @param _reader binary reader instance
     */
    static deserializeBinaryFromReader(
      _instance: DetailsEntry,
      _reader: BinaryReader
    ) {
      while (_reader.nextField()) {
        if (_reader.isEndGroup()) break;

        switch (_reader.getFieldNumber()) {
          case 1:
            _instance.key = _reader.readString();
            break;
          case 2:
            _instance.value = _reader.readString();
            break;
          default:
            _reader.skipField();
        }
      }

      DetailsEntry.refineValues(_instance);
    }

    /**
     * Serializes a message to binary format using provided binary reader
     * @param _instance message instance
     * @param _writer binary writer instance
     */
    static serializeBinaryToWriter(
      _instance: DetailsEntry,
      _writer: BinaryWriter
    ) {
      if (_instance.key) {
        _writer.writeString(1, _instance.key);
      }
      if (_instance.value) {
        _writer.writeString(2, _instance.value);
      }
    }

    private _key: string;
    private _value: string;

    /**
     * Message constructor. Initializes the properties and applies default Protobuf values if necessary
     * @param _value initial values object or instance of DetailsEntry to deeply clone from
     */
    constructor(_value?: RecursivePartial<DetailsEntry.AsObject>) {
      _value = _value || {};
      this.key = _value.key;
      this.value = _value.value;
      DetailsEntry.refineValues(this);
    }
    get key(): string {
      return this._key;
    }
    set key(value: string) {
      this._key = value;
    }
    get value(): string {
      return this._value;
    }
    set value(value: string) {
      this._value = value;
    }

    /**
     * Serialize message to binary data
     * @param instance message instance
     */
    serializeBinary() {
      const writer = new BinaryWriter();
      DetailsEntry.serializeBinaryToWriter(this, writer);
      return writer.getResultBuffer();
    }

    /**
     * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
     */
    toObject(): DetailsEntry.AsObject {
      return {
        key: this.key,
        value: this.value
      };
    }

    /**
     * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
     */
    toJSON() {
      return this.toObject();
    }

    /**
     * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
     * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
     * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
     */
    toProtobufJSON(
      // @ts-ignore
      options?: ToProtobufJSONOptions
    ): DetailsEntry.AsProtobufJSON {
      return {
        key: this.key,
        value: this.value
      };
    }
  }
  export module DetailsEntry {
    /**
     * Standard JavaScript object representation for DetailsEntry
     */
    export interface AsObject {
      key: string;
      value: string;
    }

    /**
     * Protobuf JSON representation for DetailsEntry
     */
    export interface AsProtobufJSON {
      key: string;
      value: string;
    }
  }
}

/**
 * Message implementation for ondewo.s2t.S2tPipelineId
 */
export class S2tPipelineId implements GrpcMessage {
  static id = 'ondewo.s2t.S2tPipelineId';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tPipelineId();
    S2tPipelineId.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tPipelineId) {
    _instance.id = _instance.id || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tPipelineId,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.id = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tPipelineId.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tPipelineId,
    _writer: BinaryWriter
  ) {
    if (_instance.id) {
      _writer.writeString(1, _instance.id);
    }
  }

  private _id: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tPipelineId to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tPipelineId.AsObject>) {
    _value = _value || {};
    this.id = _value.id;
    S2tPipelineId.refineValues(this);
  }
  get id(): string {
    return this._id;
  }
  set id(value: string) {
    this._id = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tPipelineId.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tPipelineId.AsObject {
    return {
      id: this.id
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tPipelineId.AsProtobufJSON {
    return {
      id: this.id
    };
  }
}
export module S2tPipelineId {
  /**
   * Standard JavaScript object representation for S2tPipelineId
   */
  export interface AsObject {
    id: string;
  }

  /**
   * Protobuf JSON representation for S2tPipelineId
   */
  export interface AsProtobufJSON {
    id: string;
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tPipelinesRequest
 */
export class ListS2tPipelinesRequest implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tPipelinesRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tPipelinesRequest();
    ListS2tPipelinesRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tPipelinesRequest) {
    _instance.languages = _instance.languages || [];
    _instance.pipelineOwners = _instance.pipelineOwners || [];
    _instance.domains = _instance.domains || [];
    _instance.registeredOnly = _instance.registeredOnly || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tPipelinesRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.languages = _instance.languages || []).push(
            _reader.readString()
          );
          break;
        case 2:
          (_instance.pipelineOwners = _instance.pipelineOwners || []).push(
            _reader.readString()
          );
          break;
        case 3:
          (_instance.domains = _instance.domains || []).push(
            _reader.readString()
          );
          break;
        case 4:
          _instance.registeredOnly = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tPipelinesRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tPipelinesRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.languages && _instance.languages.length) {
      _writer.writeRepeatedString(1, _instance.languages);
    }
    if (_instance.pipelineOwners && _instance.pipelineOwners.length) {
      _writer.writeRepeatedString(2, _instance.pipelineOwners);
    }
    if (_instance.domains && _instance.domains.length) {
      _writer.writeRepeatedString(3, _instance.domains);
    }
    if (_instance.registeredOnly) {
      _writer.writeBool(4, _instance.registeredOnly);
    }
  }

  private _languages: string[];
  private _pipelineOwners: string[];
  private _domains: string[];
  private _registeredOnly: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tPipelinesRequest to deeply clone from
   */
  constructor(_value?: RecursivePartial<ListS2tPipelinesRequest.AsObject>) {
    _value = _value || {};
    this.languages = (_value.languages || []).slice();
    this.pipelineOwners = (_value.pipelineOwners || []).slice();
    this.domains = (_value.domains || []).slice();
    this.registeredOnly = _value.registeredOnly;
    ListS2tPipelinesRequest.refineValues(this);
  }
  get languages(): string[] {
    return this._languages;
  }
  set languages(value: string[]) {
    this._languages = value;
  }
  get pipelineOwners(): string[] {
    return this._pipelineOwners;
  }
  set pipelineOwners(value: string[]) {
    this._pipelineOwners = value;
  }
  get domains(): string[] {
    return this._domains;
  }
  set domains(value: string[]) {
    this._domains = value;
  }
  get registeredOnly(): boolean {
    return this._registeredOnly;
  }
  set registeredOnly(value: boolean) {
    this._registeredOnly = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tPipelinesRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tPipelinesRequest.AsObject {
    return {
      languages: (this.languages || []).slice(),
      pipelineOwners: (this.pipelineOwners || []).slice(),
      domains: (this.domains || []).slice(),
      registeredOnly: this.registeredOnly
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tPipelinesRequest.AsProtobufJSON {
    return {
      languages: (this.languages || []).slice(),
      pipelineOwners: (this.pipelineOwners || []).slice(),
      domains: (this.domains || []).slice(),
      registeredOnly: this.registeredOnly
    };
  }
}
export module ListS2tPipelinesRequest {
  /**
   * Standard JavaScript object representation for ListS2tPipelinesRequest
   */
  export interface AsObject {
    languages: string[];
    pipelineOwners: string[];
    domains: string[];
    registeredOnly: boolean;
  }

  /**
   * Protobuf JSON representation for ListS2tPipelinesRequest
   */
  export interface AsProtobufJSON {
    languages: string[];
    pipelineOwners: string[];
    domains: string[];
    registeredOnly: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tPipelinesResponse
 */
export class ListS2tPipelinesResponse implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tPipelinesResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tPipelinesResponse();
    ListS2tPipelinesResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tPipelinesResponse) {
    _instance.pipelineConfigs = _instance.pipelineConfigs || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tPipelinesResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          const messageInitializer1 = new Speech2TextConfig();
          _reader.readMessage(
            messageInitializer1,
            Speech2TextConfig.deserializeBinaryFromReader
          );
          (_instance.pipelineConfigs = _instance.pipelineConfigs || []).push(
            messageInitializer1
          );
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tPipelinesResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tPipelinesResponse,
    _writer: BinaryWriter
  ) {
    if (_instance.pipelineConfigs && _instance.pipelineConfigs.length) {
      _writer.writeRepeatedMessage(
        1,
        _instance.pipelineConfigs as any,
        Speech2TextConfig.serializeBinaryToWriter
      );
    }
  }

  private _pipelineConfigs?: Speech2TextConfig[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tPipelinesResponse to deeply clone from
   */
  constructor(_value?: RecursivePartial<ListS2tPipelinesResponse.AsObject>) {
    _value = _value || {};
    this.pipelineConfigs = (_value.pipelineConfigs || []).map(
      m => new Speech2TextConfig(m)
    );
    ListS2tPipelinesResponse.refineValues(this);
  }
  get pipelineConfigs(): Speech2TextConfig[] | undefined {
    return this._pipelineConfigs;
  }
  set pipelineConfigs(value: Speech2TextConfig[] | undefined) {
    this._pipelineConfigs = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tPipelinesResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tPipelinesResponse.AsObject {
    return {
      pipelineConfigs: (this.pipelineConfigs || []).map(m => m.toObject())
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tPipelinesResponse.AsProtobufJSON {
    return {
      pipelineConfigs: (this.pipelineConfigs || []).map(m =>
        m.toProtobufJSON(options)
      )
    };
  }
}
export module ListS2tPipelinesResponse {
  /**
   * Standard JavaScript object representation for ListS2tPipelinesResponse
   */
  export interface AsObject {
    pipelineConfigs?: Speech2TextConfig.AsObject[];
  }

  /**
   * Protobuf JSON representation for ListS2tPipelinesResponse
   */
  export interface AsProtobufJSON {
    pipelineConfigs: Speech2TextConfig.AsProtobufJSON[] | null;
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tLanguagesRequest
 */
export class ListS2tLanguagesRequest implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tLanguagesRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tLanguagesRequest();
    ListS2tLanguagesRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tLanguagesRequest) {
    _instance.domains = _instance.domains || [];
    _instance.pipelineOwners = _instance.pipelineOwners || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tLanguagesRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.domains = _instance.domains || []).push(
            _reader.readString()
          );
          break;
        case 2:
          (_instance.pipelineOwners = _instance.pipelineOwners || []).push(
            _reader.readString()
          );
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tLanguagesRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tLanguagesRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.domains && _instance.domains.length) {
      _writer.writeRepeatedString(1, _instance.domains);
    }
    if (_instance.pipelineOwners && _instance.pipelineOwners.length) {
      _writer.writeRepeatedString(2, _instance.pipelineOwners);
    }
  }

  private _domains: string[];
  private _pipelineOwners: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tLanguagesRequest to deeply clone from
   */
  constructor(_value?: RecursivePartial<ListS2tLanguagesRequest.AsObject>) {
    _value = _value || {};
    this.domains = (_value.domains || []).slice();
    this.pipelineOwners = (_value.pipelineOwners || []).slice();
    ListS2tLanguagesRequest.refineValues(this);
  }
  get domains(): string[] {
    return this._domains;
  }
  set domains(value: string[]) {
    this._domains = value;
  }
  get pipelineOwners(): string[] {
    return this._pipelineOwners;
  }
  set pipelineOwners(value: string[]) {
    this._pipelineOwners = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tLanguagesRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tLanguagesRequest.AsObject {
    return {
      domains: (this.domains || []).slice(),
      pipelineOwners: (this.pipelineOwners || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tLanguagesRequest.AsProtobufJSON {
    return {
      domains: (this.domains || []).slice(),
      pipelineOwners: (this.pipelineOwners || []).slice()
    };
  }
}
export module ListS2tLanguagesRequest {
  /**
   * Standard JavaScript object representation for ListS2tLanguagesRequest
   */
  export interface AsObject {
    domains: string[];
    pipelineOwners: string[];
  }

  /**
   * Protobuf JSON representation for ListS2tLanguagesRequest
   */
  export interface AsProtobufJSON {
    domains: string[];
    pipelineOwners: string[];
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tLanguagesResponse
 */
export class ListS2tLanguagesResponse implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tLanguagesResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tLanguagesResponse();
    ListS2tLanguagesResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tLanguagesResponse) {
    _instance.languages = _instance.languages || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tLanguagesResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.languages = _instance.languages || []).push(
            _reader.readString()
          );
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tLanguagesResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tLanguagesResponse,
    _writer: BinaryWriter
  ) {
    if (_instance.languages && _instance.languages.length) {
      _writer.writeRepeatedString(1, _instance.languages);
    }
  }

  private _languages: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tLanguagesResponse to deeply clone from
   */
  constructor(_value?: RecursivePartial<ListS2tLanguagesResponse.AsObject>) {
    _value = _value || {};
    this.languages = (_value.languages || []).slice();
    ListS2tLanguagesResponse.refineValues(this);
  }
  get languages(): string[] {
    return this._languages;
  }
  set languages(value: string[]) {
    this._languages = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tLanguagesResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tLanguagesResponse.AsObject {
    return {
      languages: (this.languages || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tLanguagesResponse.AsProtobufJSON {
    return {
      languages: (this.languages || []).slice()
    };
  }
}
export module ListS2tLanguagesResponse {
  /**
   * Standard JavaScript object representation for ListS2tLanguagesResponse
   */
  export interface AsObject {
    languages: string[];
  }

  /**
   * Protobuf JSON representation for ListS2tLanguagesResponse
   */
  export interface AsProtobufJSON {
    languages: string[];
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tDomainsRequest
 */
export class ListS2tDomainsRequest implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tDomainsRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tDomainsRequest();
    ListS2tDomainsRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tDomainsRequest) {
    _instance.languages = _instance.languages || [];
    _instance.pipelineOwners = _instance.pipelineOwners || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tDomainsRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.languages = _instance.languages || []).push(
            _reader.readString()
          );
          break;
        case 2:
          (_instance.pipelineOwners = _instance.pipelineOwners || []).push(
            _reader.readString()
          );
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tDomainsRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tDomainsRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.languages && _instance.languages.length) {
      _writer.writeRepeatedString(1, _instance.languages);
    }
    if (_instance.pipelineOwners && _instance.pipelineOwners.length) {
      _writer.writeRepeatedString(2, _instance.pipelineOwners);
    }
  }

  private _languages: string[];
  private _pipelineOwners: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tDomainsRequest to deeply clone from
   */
  constructor(_value?: RecursivePartial<ListS2tDomainsRequest.AsObject>) {
    _value = _value || {};
    this.languages = (_value.languages || []).slice();
    this.pipelineOwners = (_value.pipelineOwners || []).slice();
    ListS2tDomainsRequest.refineValues(this);
  }
  get languages(): string[] {
    return this._languages;
  }
  set languages(value: string[]) {
    this._languages = value;
  }
  get pipelineOwners(): string[] {
    return this._pipelineOwners;
  }
  set pipelineOwners(value: string[]) {
    this._pipelineOwners = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tDomainsRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tDomainsRequest.AsObject {
    return {
      languages: (this.languages || []).slice(),
      pipelineOwners: (this.pipelineOwners || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tDomainsRequest.AsProtobufJSON {
    return {
      languages: (this.languages || []).slice(),
      pipelineOwners: (this.pipelineOwners || []).slice()
    };
  }
}
export module ListS2tDomainsRequest {
  /**
   * Standard JavaScript object representation for ListS2tDomainsRequest
   */
  export interface AsObject {
    languages: string[];
    pipelineOwners: string[];
  }

  /**
   * Protobuf JSON representation for ListS2tDomainsRequest
   */
  export interface AsProtobufJSON {
    languages: string[];
    pipelineOwners: string[];
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tDomainsResponse
 */
export class ListS2tDomainsResponse implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tDomainsResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tDomainsResponse();
    ListS2tDomainsResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tDomainsResponse) {
    _instance.domains = _instance.domains || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tDomainsResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.domains = _instance.domains || []).push(
            _reader.readString()
          );
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tDomainsResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tDomainsResponse,
    _writer: BinaryWriter
  ) {
    if (_instance.domains && _instance.domains.length) {
      _writer.writeRepeatedString(1, _instance.domains);
    }
  }

  private _domains: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tDomainsResponse to deeply clone from
   */
  constructor(_value?: RecursivePartial<ListS2tDomainsResponse.AsObject>) {
    _value = _value || {};
    this.domains = (_value.domains || []).slice();
    ListS2tDomainsResponse.refineValues(this);
  }
  get domains(): string[] {
    return this._domains;
  }
  set domains(value: string[]) {
    this._domains = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tDomainsResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tDomainsResponse.AsObject {
    return {
      domains: (this.domains || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tDomainsResponse.AsProtobufJSON {
    return {
      domains: (this.domains || []).slice()
    };
  }
}
export module ListS2tDomainsResponse {
  /**
   * Standard JavaScript object representation for ListS2tDomainsResponse
   */
  export interface AsObject {
    domains: string[];
  }

  /**
   * Protobuf JSON representation for ListS2tDomainsResponse
   */
  export interface AsProtobufJSON {
    domains: string[];
  }
}

/**
 * Message implementation for ondewo.s2t.S2tGetServiceInfoResponse
 */
export class S2tGetServiceInfoResponse implements GrpcMessage {
  static id = 'ondewo.s2t.S2tGetServiceInfoResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tGetServiceInfoResponse();
    S2tGetServiceInfoResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tGetServiceInfoResponse) {
    _instance.version = _instance.version || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tGetServiceInfoResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.version = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tGetServiceInfoResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tGetServiceInfoResponse,
    _writer: BinaryWriter
  ) {
    if (_instance.version) {
      _writer.writeString(1, _instance.version);
    }
  }

  private _version: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tGetServiceInfoResponse to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tGetServiceInfoResponse.AsObject>) {
    _value = _value || {};
    this.version = _value.version;
    S2tGetServiceInfoResponse.refineValues(this);
  }
  get version(): string {
    return this._version;
  }
  set version(value: string) {
    this._version = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tGetServiceInfoResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tGetServiceInfoResponse.AsObject {
    return {
      version: this.version
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tGetServiceInfoResponse.AsProtobufJSON {
    return {
      version: this.version
    };
  }
}
export module S2tGetServiceInfoResponse {
  /**
   * Standard JavaScript object representation for S2tGetServiceInfoResponse
   */
  export interface AsObject {
    version: string;
  }

  /**
   * Protobuf JSON representation for S2tGetServiceInfoResponse
   */
  export interface AsProtobufJSON {
    version: string;
  }
}

/**
 * Message implementation for ondewo.s2t.Speech2TextConfig
 */
export class Speech2TextConfig implements GrpcMessage {
  static id = 'ondewo.s2t.Speech2TextConfig';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Speech2TextConfig();
    Speech2TextConfig.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Speech2TextConfig) {
    _instance.id = _instance.id || '';
    _instance.description = _instance.description || undefined;
    _instance.active = _instance.active || false;
    _instance.inference = _instance.inference || undefined;
    _instance.streamingServer = _instance.streamingServer || undefined;
    _instance.voiceActivityDetection =
      _instance.voiceActivityDetection || undefined;
    _instance.postProcessing = _instance.postProcessing || undefined;
    _instance.logging = _instance.logging || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Speech2TextConfig,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.id = _reader.readString();
          break;
        case 2:
          _instance.description = new S2tDescription();
          _reader.readMessage(
            _instance.description,
            S2tDescription.deserializeBinaryFromReader
          );
          break;
        case 3:
          _instance.active = _reader.readBool();
          break;
        case 4:
          _instance.inference = new S2tInference();
          _reader.readMessage(
            _instance.inference,
            S2tInference.deserializeBinaryFromReader
          );
          break;
        case 5:
          _instance.streamingServer = new StreamingServer();
          _reader.readMessage(
            _instance.streamingServer,
            StreamingServer.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.voiceActivityDetection = new VoiceActivityDetection();
          _reader.readMessage(
            _instance.voiceActivityDetection,
            VoiceActivityDetection.deserializeBinaryFromReader
          );
          break;
        case 7:
          _instance.postProcessing = new PostProcessing();
          _reader.readMessage(
            _instance.postProcessing,
            PostProcessing.deserializeBinaryFromReader
          );
          break;
        case 8:
          _instance.logging = new Logging();
          _reader.readMessage(
            _instance.logging,
            Logging.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    Speech2TextConfig.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: Speech2TextConfig,
    _writer: BinaryWriter
  ) {
    if (_instance.id) {
      _writer.writeString(1, _instance.id);
    }
    if (_instance.description) {
      _writer.writeMessage(
        2,
        _instance.description as any,
        S2tDescription.serializeBinaryToWriter
      );
    }
    if (_instance.active) {
      _writer.writeBool(3, _instance.active);
    }
    if (_instance.inference) {
      _writer.writeMessage(
        4,
        _instance.inference as any,
        S2tInference.serializeBinaryToWriter
      );
    }
    if (_instance.streamingServer) {
      _writer.writeMessage(
        5,
        _instance.streamingServer as any,
        StreamingServer.serializeBinaryToWriter
      );
    }
    if (_instance.voiceActivityDetection) {
      _writer.writeMessage(
        6,
        _instance.voiceActivityDetection as any,
        VoiceActivityDetection.serializeBinaryToWriter
      );
    }
    if (_instance.postProcessing) {
      _writer.writeMessage(
        7,
        _instance.postProcessing as any,
        PostProcessing.serializeBinaryToWriter
      );
    }
    if (_instance.logging) {
      _writer.writeMessage(
        8,
        _instance.logging as any,
        Logging.serializeBinaryToWriter
      );
    }
  }

  private _id: string;
  private _description?: S2tDescription;
  private _active: boolean;
  private _inference?: S2tInference;
  private _streamingServer?: StreamingServer;
  private _voiceActivityDetection?: VoiceActivityDetection;
  private _postProcessing?: PostProcessing;
  private _logging?: Logging;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Speech2TextConfig to deeply clone from
   */
  constructor(_value?: RecursivePartial<Speech2TextConfig.AsObject>) {
    _value = _value || {};
    this.id = _value.id;
    this.description = _value.description
      ? new S2tDescription(_value.description)
      : undefined;
    this.active = _value.active;
    this.inference = _value.inference
      ? new S2tInference(_value.inference)
      : undefined;
    this.streamingServer = _value.streamingServer
      ? new StreamingServer(_value.streamingServer)
      : undefined;
    this.voiceActivityDetection = _value.voiceActivityDetection
      ? new VoiceActivityDetection(_value.voiceActivityDetection)
      : undefined;
    this.postProcessing = _value.postProcessing
      ? new PostProcessing(_value.postProcessing)
      : undefined;
    this.logging = _value.logging ? new Logging(_value.logging) : undefined;
    Speech2TextConfig.refineValues(this);
  }
  get id(): string {
    return this._id;
  }
  set id(value: string) {
    this._id = value;
  }
  get description(): S2tDescription | undefined {
    return this._description;
  }
  set description(value: S2tDescription | undefined) {
    this._description = value;
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get inference(): S2tInference | undefined {
    return this._inference;
  }
  set inference(value: S2tInference | undefined) {
    this._inference = value;
  }
  get streamingServer(): StreamingServer | undefined {
    return this._streamingServer;
  }
  set streamingServer(value: StreamingServer | undefined) {
    this._streamingServer = value;
  }
  get voiceActivityDetection(): VoiceActivityDetection | undefined {
    return this._voiceActivityDetection;
  }
  set voiceActivityDetection(value: VoiceActivityDetection | undefined) {
    this._voiceActivityDetection = value;
  }
  get postProcessing(): PostProcessing | undefined {
    return this._postProcessing;
  }
  set postProcessing(value: PostProcessing | undefined) {
    this._postProcessing = value;
  }
  get logging(): Logging | undefined {
    return this._logging;
  }
  set logging(value: Logging | undefined) {
    this._logging = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Speech2TextConfig.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Speech2TextConfig.AsObject {
    return {
      id: this.id,
      description: this.description ? this.description.toObject() : undefined,
      active: this.active,
      inference: this.inference ? this.inference.toObject() : undefined,
      streamingServer: this.streamingServer
        ? this.streamingServer.toObject()
        : undefined,
      voiceActivityDetection: this.voiceActivityDetection
        ? this.voiceActivityDetection.toObject()
        : undefined,
      postProcessing: this.postProcessing
        ? this.postProcessing.toObject()
        : undefined,
      logging: this.logging ? this.logging.toObject() : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Speech2TextConfig.AsProtobufJSON {
    return {
      id: this.id,
      description: this.description
        ? this.description.toProtobufJSON(options)
        : null,
      active: this.active,
      inference: this.inference ? this.inference.toProtobufJSON(options) : null,
      streamingServer: this.streamingServer
        ? this.streamingServer.toProtobufJSON(options)
        : null,
      voiceActivityDetection: this.voiceActivityDetection
        ? this.voiceActivityDetection.toProtobufJSON(options)
        : null,
      postProcessing: this.postProcessing
        ? this.postProcessing.toProtobufJSON(options)
        : null,
      logging: this.logging ? this.logging.toProtobufJSON(options) : null
    };
  }
}
export module Speech2TextConfig {
  /**
   * Standard JavaScript object representation for Speech2TextConfig
   */
  export interface AsObject {
    id: string;
    description?: S2tDescription.AsObject;
    active: boolean;
    inference?: S2tInference.AsObject;
    streamingServer?: StreamingServer.AsObject;
    voiceActivityDetection?: VoiceActivityDetection.AsObject;
    postProcessing?: PostProcessing.AsObject;
    logging?: Logging.AsObject;
  }

  /**
   * Protobuf JSON representation for Speech2TextConfig
   */
  export interface AsProtobufJSON {
    id: string;
    description: S2tDescription.AsProtobufJSON | null;
    active: boolean;
    inference: S2tInference.AsProtobufJSON | null;
    streamingServer: StreamingServer.AsProtobufJSON | null;
    voiceActivityDetection: VoiceActivityDetection.AsProtobufJSON | null;
    postProcessing: PostProcessing.AsProtobufJSON | null;
    logging: Logging.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tDescription
 */
export class S2tDescription implements GrpcMessage {
  static id = 'ondewo.s2t.S2tDescription';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tDescription();
    S2tDescription.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tDescription) {
    _instance.language = _instance.language || '';
    _instance.pipelineOwner = _instance.pipelineOwner || '';
    _instance.domain = _instance.domain || '';
    _instance.comments = _instance.comments || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tDescription,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.language = _reader.readString();
          break;
        case 2:
          _instance.pipelineOwner = _reader.readString();
          break;
        case 3:
          _instance.domain = _reader.readString();
          break;
        case 4:
          _instance.comments = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tDescription.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tDescription,
    _writer: BinaryWriter
  ) {
    if (_instance.language) {
      _writer.writeString(1, _instance.language);
    }
    if (_instance.pipelineOwner) {
      _writer.writeString(2, _instance.pipelineOwner);
    }
    if (_instance.domain) {
      _writer.writeString(3, _instance.domain);
    }
    if (_instance.comments) {
      _writer.writeString(4, _instance.comments);
    }
  }

  private _language: string;
  private _pipelineOwner: string;
  private _domain: string;
  private _comments: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tDescription to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tDescription.AsObject>) {
    _value = _value || {};
    this.language = _value.language;
    this.pipelineOwner = _value.pipelineOwner;
    this.domain = _value.domain;
    this.comments = _value.comments;
    S2tDescription.refineValues(this);
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get pipelineOwner(): string {
    return this._pipelineOwner;
  }
  set pipelineOwner(value: string) {
    this._pipelineOwner = value;
  }
  get domain(): string {
    return this._domain;
  }
  set domain(value: string) {
    this._domain = value;
  }
  get comments(): string {
    return this._comments;
  }
  set comments(value: string) {
    this._comments = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tDescription.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tDescription.AsObject {
    return {
      language: this.language,
      pipelineOwner: this.pipelineOwner,
      domain: this.domain,
      comments: this.comments
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tDescription.AsProtobufJSON {
    return {
      language: this.language,
      pipelineOwner: this.pipelineOwner,
      domain: this.domain,
      comments: this.comments
    };
  }
}
export module S2tDescription {
  /**
   * Standard JavaScript object representation for S2tDescription
   */
  export interface AsObject {
    language: string;
    pipelineOwner: string;
    domain: string;
    comments: string;
  }

  /**
   * Protobuf JSON representation for S2tDescription
   */
  export interface AsProtobufJSON {
    language: string;
    pipelineOwner: string;
    domain: string;
    comments: string;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tInference
 */
export class S2tInference implements GrpcMessage {
  static id = 'ondewo.s2t.S2tInference';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tInference();
    S2tInference.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tInference) {
    _instance.acousticModels = _instance.acousticModels || undefined;
    _instance.languageModels = _instance.languageModels || undefined;
    _instance.inferenceBackend = _instance.inferenceBackend || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tInference,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.acousticModels = new AcousticModels();
          _reader.readMessage(
            _instance.acousticModels,
            AcousticModels.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.languageModels = new LanguageModels();
          _reader.readMessage(
            _instance.languageModels,
            LanguageModels.deserializeBinaryFromReader
          );
          break;
        case 3:
          _instance.inferenceBackend = _reader.readEnum();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tInference.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tInference,
    _writer: BinaryWriter
  ) {
    if (_instance.acousticModels) {
      _writer.writeMessage(
        1,
        _instance.acousticModels as any,
        AcousticModels.serializeBinaryToWriter
      );
    }
    if (_instance.languageModels) {
      _writer.writeMessage(
        2,
        _instance.languageModels as any,
        LanguageModels.serializeBinaryToWriter
      );
    }
    if (_instance.inferenceBackend) {
      _writer.writeEnum(3, _instance.inferenceBackend);
    }
  }

  private _acousticModels?: AcousticModels;
  private _languageModels?: LanguageModels;
  private _inferenceBackend: InferenceBackend;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tInference to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tInference.AsObject>) {
    _value = _value || {};
    this.acousticModels = _value.acousticModels
      ? new AcousticModels(_value.acousticModels)
      : undefined;
    this.languageModels = _value.languageModels
      ? new LanguageModels(_value.languageModels)
      : undefined;
    this.inferenceBackend = _value.inferenceBackend;
    S2tInference.refineValues(this);
  }
  get acousticModels(): AcousticModels | undefined {
    return this._acousticModels;
  }
  set acousticModels(value: AcousticModels | undefined) {
    this._acousticModels = value;
  }
  get languageModels(): LanguageModels | undefined {
    return this._languageModels;
  }
  set languageModels(value: LanguageModels | undefined) {
    this._languageModels = value;
  }
  get inferenceBackend(): InferenceBackend {
    return this._inferenceBackend;
  }
  set inferenceBackend(value: InferenceBackend) {
    this._inferenceBackend = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tInference.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tInference.AsObject {
    return {
      acousticModels: this.acousticModels
        ? this.acousticModels.toObject()
        : undefined,
      languageModels: this.languageModels
        ? this.languageModels.toObject()
        : undefined,
      inferenceBackend: this.inferenceBackend
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tInference.AsProtobufJSON {
    return {
      acousticModels: this.acousticModels
        ? this.acousticModels.toProtobufJSON(options)
        : null,
      languageModels: this.languageModels
        ? this.languageModels.toProtobufJSON(options)
        : null,
      inferenceBackend:
        InferenceBackend[
          this.inferenceBackend === null || this.inferenceBackend === undefined
            ? 0
            : this.inferenceBackend
        ]
    };
  }
}
export module S2tInference {
  /**
   * Standard JavaScript object representation for S2tInference
   */
  export interface AsObject {
    acousticModels?: AcousticModels.AsObject;
    languageModels?: LanguageModels.AsObject;
    inferenceBackend: InferenceBackend;
  }

  /**
   * Protobuf JSON representation for S2tInference
   */
  export interface AsProtobufJSON {
    acousticModels: AcousticModels.AsProtobufJSON | null;
    languageModels: LanguageModels.AsProtobufJSON | null;
    inferenceBackend: string;
  }
}

/**
 * Message implementation for ondewo.s2t.AcousticModels
 */
export class AcousticModels implements GrpcMessage {
  static id = 'ondewo.s2t.AcousticModels';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new AcousticModels();
    AcousticModels.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: AcousticModels) {
    _instance.type = _instance.type || '';
    _instance.wav2vec = _instance.wav2vec || undefined;
    _instance.wav2vecTriton = _instance.wav2vecTriton || undefined;
    _instance.whisper = _instance.whisper || undefined;
    _instance.whisperTriton = _instance.whisperTriton || undefined;
    _instance.s2tCloudServiceAmazon =
      _instance.s2tCloudServiceAmazon || undefined;
    _instance.s2tCloudServiceDeepgram =
      _instance.s2tCloudServiceDeepgram || undefined;
    _instance.s2tCloudServiceGoogle =
      _instance.s2tCloudServiceGoogle || undefined;
    _instance.s2tCloudServiceMicrosoft =
      _instance.s2tCloudServiceMicrosoft || undefined;
    _instance.parakeet = _instance.parakeet || undefined;
    _instance.nemotronStreaming = _instance.nemotronStreaming || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: AcousticModels,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.type = _reader.readString();
          break;
        case 2:
          _instance.wav2vec = new Wav2Vec();
          _reader.readMessage(
            _instance.wav2vec,
            Wav2Vec.deserializeBinaryFromReader
          );
          break;
        case 3:
          _instance.wav2vecTriton = new Wav2VecTriton();
          _reader.readMessage(
            _instance.wav2vecTriton,
            Wav2VecTriton.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.whisper = new Whisper();
          _reader.readMessage(
            _instance.whisper,
            Whisper.deserializeBinaryFromReader
          );
          break;
        case 5:
          _instance.whisperTriton = new WhisperTriton();
          _reader.readMessage(
            _instance.whisperTriton,
            WhisperTriton.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.s2tCloudServiceAmazon = new S2tCloudServiceAmazon();
          _reader.readMessage(
            _instance.s2tCloudServiceAmazon,
            S2tCloudServiceAmazon.deserializeBinaryFromReader
          );
          break;
        case 7:
          _instance.s2tCloudServiceDeepgram = new S2tCloudServiceDeepgram();
          _reader.readMessage(
            _instance.s2tCloudServiceDeepgram,
            S2tCloudServiceDeepgram.deserializeBinaryFromReader
          );
          break;
        case 8:
          _instance.s2tCloudServiceGoogle = new S2tCloudServiceGoogle();
          _reader.readMessage(
            _instance.s2tCloudServiceGoogle,
            S2tCloudServiceGoogle.deserializeBinaryFromReader
          );
          break;
        case 9:
          _instance.s2tCloudServiceMicrosoft = new S2tCloudServiceMicrosoft();
          _reader.readMessage(
            _instance.s2tCloudServiceMicrosoft,
            S2tCloudServiceMicrosoft.deserializeBinaryFromReader
          );
          break;
        case 10:
          _instance.parakeet = new Parakeet();
          _reader.readMessage(
            _instance.parakeet,
            Parakeet.deserializeBinaryFromReader
          );
          break;
        case 11:
          _instance.nemotronStreaming = new NemotronStreaming();
          _reader.readMessage(
            _instance.nemotronStreaming,
            NemotronStreaming.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    AcousticModels.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: AcousticModels,
    _writer: BinaryWriter
  ) {
    if (_instance.type) {
      _writer.writeString(1, _instance.type);
    }
    if (_instance.wav2vec) {
      _writer.writeMessage(
        2,
        _instance.wav2vec as any,
        Wav2Vec.serializeBinaryToWriter
      );
    }
    if (_instance.wav2vecTriton) {
      _writer.writeMessage(
        3,
        _instance.wav2vecTriton as any,
        Wav2VecTriton.serializeBinaryToWriter
      );
    }
    if (_instance.whisper) {
      _writer.writeMessage(
        4,
        _instance.whisper as any,
        Whisper.serializeBinaryToWriter
      );
    }
    if (_instance.whisperTriton) {
      _writer.writeMessage(
        5,
        _instance.whisperTriton as any,
        WhisperTriton.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudServiceAmazon) {
      _writer.writeMessage(
        6,
        _instance.s2tCloudServiceAmazon as any,
        S2tCloudServiceAmazon.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudServiceDeepgram) {
      _writer.writeMessage(
        7,
        _instance.s2tCloudServiceDeepgram as any,
        S2tCloudServiceDeepgram.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudServiceGoogle) {
      _writer.writeMessage(
        8,
        _instance.s2tCloudServiceGoogle as any,
        S2tCloudServiceGoogle.serializeBinaryToWriter
      );
    }
    if (_instance.s2tCloudServiceMicrosoft) {
      _writer.writeMessage(
        9,
        _instance.s2tCloudServiceMicrosoft as any,
        S2tCloudServiceMicrosoft.serializeBinaryToWriter
      );
    }
    if (_instance.parakeet) {
      _writer.writeMessage(
        10,
        _instance.parakeet as any,
        Parakeet.serializeBinaryToWriter
      );
    }
    if (_instance.nemotronStreaming) {
      _writer.writeMessage(
        11,
        _instance.nemotronStreaming as any,
        NemotronStreaming.serializeBinaryToWriter
      );
    }
  }

  private _type: string;
  private _wav2vec?: Wav2Vec;
  private _wav2vecTriton?: Wav2VecTriton;
  private _whisper?: Whisper;
  private _whisperTriton?: WhisperTriton;
  private _s2tCloudServiceAmazon?: S2tCloudServiceAmazon;
  private _s2tCloudServiceDeepgram?: S2tCloudServiceDeepgram;
  private _s2tCloudServiceGoogle?: S2tCloudServiceGoogle;
  private _s2tCloudServiceMicrosoft?: S2tCloudServiceMicrosoft;
  private _parakeet?: Parakeet;
  private _nemotronStreaming?: NemotronStreaming;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of AcousticModels to deeply clone from
   */
  constructor(_value?: RecursivePartial<AcousticModels.AsObject>) {
    _value = _value || {};
    this.type = _value.type;
    this.wav2vec = _value.wav2vec ? new Wav2Vec(_value.wav2vec) : undefined;
    this.wav2vecTriton = _value.wav2vecTriton
      ? new Wav2VecTriton(_value.wav2vecTriton)
      : undefined;
    this.whisper = _value.whisper ? new Whisper(_value.whisper) : undefined;
    this.whisperTriton = _value.whisperTriton
      ? new WhisperTriton(_value.whisperTriton)
      : undefined;
    this.s2tCloudServiceAmazon = _value.s2tCloudServiceAmazon
      ? new S2tCloudServiceAmazon(_value.s2tCloudServiceAmazon)
      : undefined;
    this.s2tCloudServiceDeepgram = _value.s2tCloudServiceDeepgram
      ? new S2tCloudServiceDeepgram(_value.s2tCloudServiceDeepgram)
      : undefined;
    this.s2tCloudServiceGoogle = _value.s2tCloudServiceGoogle
      ? new S2tCloudServiceGoogle(_value.s2tCloudServiceGoogle)
      : undefined;
    this.s2tCloudServiceMicrosoft = _value.s2tCloudServiceMicrosoft
      ? new S2tCloudServiceMicrosoft(_value.s2tCloudServiceMicrosoft)
      : undefined;
    this.parakeet = _value.parakeet ? new Parakeet(_value.parakeet) : undefined;
    this.nemotronStreaming = _value.nemotronStreaming
      ? new NemotronStreaming(_value.nemotronStreaming)
      : undefined;
    AcousticModels.refineValues(this);
  }
  get type(): string {
    return this._type;
  }
  set type(value: string) {
    this._type = value;
  }
  get wav2vec(): Wav2Vec | undefined {
    return this._wav2vec;
  }
  set wav2vec(value: Wav2Vec | undefined) {
    this._wav2vec = value;
  }
  get wav2vecTriton(): Wav2VecTriton | undefined {
    return this._wav2vecTriton;
  }
  set wav2vecTriton(value: Wav2VecTriton | undefined) {
    this._wav2vecTriton = value;
  }
  get whisper(): Whisper | undefined {
    return this._whisper;
  }
  set whisper(value: Whisper | undefined) {
    this._whisper = value;
  }
  get whisperTriton(): WhisperTriton | undefined {
    return this._whisperTriton;
  }
  set whisperTriton(value: WhisperTriton | undefined) {
    this._whisperTriton = value;
  }
  get s2tCloudServiceAmazon(): S2tCloudServiceAmazon | undefined {
    return this._s2tCloudServiceAmazon;
  }
  set s2tCloudServiceAmazon(value: S2tCloudServiceAmazon | undefined) {
    this._s2tCloudServiceAmazon = value;
  }
  get s2tCloudServiceDeepgram(): S2tCloudServiceDeepgram | undefined {
    return this._s2tCloudServiceDeepgram;
  }
  set s2tCloudServiceDeepgram(value: S2tCloudServiceDeepgram | undefined) {
    this._s2tCloudServiceDeepgram = value;
  }
  get s2tCloudServiceGoogle(): S2tCloudServiceGoogle | undefined {
    return this._s2tCloudServiceGoogle;
  }
  set s2tCloudServiceGoogle(value: S2tCloudServiceGoogle | undefined) {
    this._s2tCloudServiceGoogle = value;
  }
  get s2tCloudServiceMicrosoft(): S2tCloudServiceMicrosoft | undefined {
    return this._s2tCloudServiceMicrosoft;
  }
  set s2tCloudServiceMicrosoft(value: S2tCloudServiceMicrosoft | undefined) {
    this._s2tCloudServiceMicrosoft = value;
  }
  get parakeet(): Parakeet | undefined {
    return this._parakeet;
  }
  set parakeet(value: Parakeet | undefined) {
    this._parakeet = value;
  }
  get nemotronStreaming(): NemotronStreaming | undefined {
    return this._nemotronStreaming;
  }
  set nemotronStreaming(value: NemotronStreaming | undefined) {
    this._nemotronStreaming = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    AcousticModels.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): AcousticModels.AsObject {
    return {
      type: this.type,
      wav2vec: this.wav2vec ? this.wav2vec.toObject() : undefined,
      wav2vecTriton: this.wav2vecTriton
        ? this.wav2vecTriton.toObject()
        : undefined,
      whisper: this.whisper ? this.whisper.toObject() : undefined,
      whisperTriton: this.whisperTriton
        ? this.whisperTriton.toObject()
        : undefined,
      s2tCloudServiceAmazon: this.s2tCloudServiceAmazon
        ? this.s2tCloudServiceAmazon.toObject()
        : undefined,
      s2tCloudServiceDeepgram: this.s2tCloudServiceDeepgram
        ? this.s2tCloudServiceDeepgram.toObject()
        : undefined,
      s2tCloudServiceGoogle: this.s2tCloudServiceGoogle
        ? this.s2tCloudServiceGoogle.toObject()
        : undefined,
      s2tCloudServiceMicrosoft: this.s2tCloudServiceMicrosoft
        ? this.s2tCloudServiceMicrosoft.toObject()
        : undefined,
      parakeet: this.parakeet ? this.parakeet.toObject() : undefined,
      nemotronStreaming: this.nemotronStreaming
        ? this.nemotronStreaming.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): AcousticModels.AsProtobufJSON {
    return {
      type: this.type,
      wav2vec: this.wav2vec ? this.wav2vec.toProtobufJSON(options) : null,
      wav2vecTriton: this.wav2vecTriton
        ? this.wav2vecTriton.toProtobufJSON(options)
        : null,
      whisper: this.whisper ? this.whisper.toProtobufJSON(options) : null,
      whisperTriton: this.whisperTriton
        ? this.whisperTriton.toProtobufJSON(options)
        : null,
      s2tCloudServiceAmazon: this.s2tCloudServiceAmazon
        ? this.s2tCloudServiceAmazon.toProtobufJSON(options)
        : null,
      s2tCloudServiceDeepgram: this.s2tCloudServiceDeepgram
        ? this.s2tCloudServiceDeepgram.toProtobufJSON(options)
        : null,
      s2tCloudServiceGoogle: this.s2tCloudServiceGoogle
        ? this.s2tCloudServiceGoogle.toProtobufJSON(options)
        : null,
      s2tCloudServiceMicrosoft: this.s2tCloudServiceMicrosoft
        ? this.s2tCloudServiceMicrosoft.toProtobufJSON(options)
        : null,
      parakeet: this.parakeet ? this.parakeet.toProtobufJSON(options) : null,
      nemotronStreaming: this.nemotronStreaming
        ? this.nemotronStreaming.toProtobufJSON(options)
        : null
    };
  }
}
export module AcousticModels {
  /**
   * Standard JavaScript object representation for AcousticModels
   */
  export interface AsObject {
    type: string;
    wav2vec?: Wav2Vec.AsObject;
    wav2vecTriton?: Wav2VecTriton.AsObject;
    whisper?: Whisper.AsObject;
    whisperTriton?: WhisperTriton.AsObject;
    s2tCloudServiceAmazon?: S2tCloudServiceAmazon.AsObject;
    s2tCloudServiceDeepgram?: S2tCloudServiceDeepgram.AsObject;
    s2tCloudServiceGoogle?: S2tCloudServiceGoogle.AsObject;
    s2tCloudServiceMicrosoft?: S2tCloudServiceMicrosoft.AsObject;
    parakeet?: Parakeet.AsObject;
    nemotronStreaming?: NemotronStreaming.AsObject;
  }

  /**
   * Protobuf JSON representation for AcousticModels
   */
  export interface AsProtobufJSON {
    type: string;
    wav2vec: Wav2Vec.AsProtobufJSON | null;
    wav2vecTriton: Wav2VecTriton.AsProtobufJSON | null;
    whisper: Whisper.AsProtobufJSON | null;
    whisperTriton: WhisperTriton.AsProtobufJSON | null;
    s2tCloudServiceAmazon: S2tCloudServiceAmazon.AsProtobufJSON | null;
    s2tCloudServiceDeepgram: S2tCloudServiceDeepgram.AsProtobufJSON | null;
    s2tCloudServiceGoogle: S2tCloudServiceGoogle.AsProtobufJSON | null;
    s2tCloudServiceMicrosoft: S2tCloudServiceMicrosoft.AsProtobufJSON | null;
    parakeet: Parakeet.AsProtobufJSON | null;
    nemotronStreaming: NemotronStreaming.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudServiceAmazon
 */
export class S2tCloudServiceAmazon implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudServiceAmazon';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudServiceAmazon();
    S2tCloudServiceAmazon.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudServiceAmazon) {
    _instance.language = _instance.language || '';
    _instance.streamingAvailable = _instance.streamingAvailable || false;
    _instance.enablePartialResultsStabilization =
      _instance.enablePartialResultsStabilization || false;
    _instance.partialResultsStability = _instance.partialResultsStability || '';
    _instance.languageModelName = _instance.languageModelName || '';
    _instance.vocabularyName = _instance.vocabularyName || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudServiceAmazon,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.language = _reader.readString();
          break;
        case 2:
          _instance.streamingAvailable = _reader.readBool();
          break;
        case 3:
          _instance.enablePartialResultsStabilization = _reader.readBool();
          break;
        case 4:
          _instance.partialResultsStability = _reader.readString();
          break;
        case 5:
          _instance.languageModelName = _reader.readString();
          break;
        case 6:
          _instance.vocabularyName = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudServiceAmazon.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudServiceAmazon,
    _writer: BinaryWriter
  ) {
    if (_instance.language) {
      _writer.writeString(1, _instance.language);
    }
    if (_instance.streamingAvailable) {
      _writer.writeBool(2, _instance.streamingAvailable);
    }
    if (_instance.enablePartialResultsStabilization) {
      _writer.writeBool(3, _instance.enablePartialResultsStabilization);
    }
    if (_instance.partialResultsStability) {
      _writer.writeString(4, _instance.partialResultsStability);
    }
    if (_instance.languageModelName) {
      _writer.writeString(5, _instance.languageModelName);
    }
    if (_instance.vocabularyName) {
      _writer.writeString(6, _instance.vocabularyName);
    }
  }

  private _language: string;
  private _streamingAvailable: boolean;
  private _enablePartialResultsStabilization: boolean;
  private _partialResultsStability: string;
  private _languageModelName: string;
  private _vocabularyName: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudServiceAmazon to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tCloudServiceAmazon.AsObject>) {
    _value = _value || {};
    this.language = _value.language;
    this.streamingAvailable = _value.streamingAvailable;
    this.enablePartialResultsStabilization =
      _value.enablePartialResultsStabilization;
    this.partialResultsStability = _value.partialResultsStability;
    this.languageModelName = _value.languageModelName;
    this.vocabularyName = _value.vocabularyName;
    S2tCloudServiceAmazon.refineValues(this);
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get streamingAvailable(): boolean {
    return this._streamingAvailable;
  }
  set streamingAvailable(value: boolean) {
    this._streamingAvailable = value;
  }
  get enablePartialResultsStabilization(): boolean {
    return this._enablePartialResultsStabilization;
  }
  set enablePartialResultsStabilization(value: boolean) {
    this._enablePartialResultsStabilization = value;
  }
  get partialResultsStability(): string {
    return this._partialResultsStability;
  }
  set partialResultsStability(value: string) {
    this._partialResultsStability = value;
  }
  get languageModelName(): string {
    return this._languageModelName;
  }
  set languageModelName(value: string) {
    this._languageModelName = value;
  }
  get vocabularyName(): string {
    return this._vocabularyName;
  }
  set vocabularyName(value: string) {
    this._vocabularyName = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudServiceAmazon.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudServiceAmazon.AsObject {
    return {
      language: this.language,
      streamingAvailable: this.streamingAvailable,
      enablePartialResultsStabilization: this.enablePartialResultsStabilization,
      partialResultsStability: this.partialResultsStability,
      languageModelName: this.languageModelName,
      vocabularyName: this.vocabularyName
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudServiceAmazon.AsProtobufJSON {
    return {
      language: this.language,
      streamingAvailable: this.streamingAvailable,
      enablePartialResultsStabilization: this.enablePartialResultsStabilization,
      partialResultsStability: this.partialResultsStability,
      languageModelName: this.languageModelName,
      vocabularyName: this.vocabularyName
    };
  }
}
export module S2tCloudServiceAmazon {
  /**
   * Standard JavaScript object representation for S2tCloudServiceAmazon
   */
  export interface AsObject {
    language: string;
    streamingAvailable: boolean;
    enablePartialResultsStabilization: boolean;
    partialResultsStability: string;
    languageModelName: string;
    vocabularyName: string;
  }

  /**
   * Protobuf JSON representation for S2tCloudServiceAmazon
   */
  export interface AsProtobufJSON {
    language: string;
    streamingAvailable: boolean;
    enablePartialResultsStabilization: boolean;
    partialResultsStability: string;
    languageModelName: string;
    vocabularyName: string;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudServiceDeepgram
 */
export class S2tCloudServiceDeepgram implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudServiceDeepgram';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudServiceDeepgram();
    S2tCloudServiceDeepgram.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudServiceDeepgram) {
    _instance.modelName = _instance.modelName || '';
    _instance.language = _instance.language || '';
    _instance.punctuate = _instance.punctuate || false;
    _instance.smartFormat = _instance.smartFormat || false;
    _instance.numerals = _instance.numerals || false;
    _instance.measurements = _instance.measurements || false;
    _instance.dictation = _instance.dictation || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudServiceDeepgram,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.modelName = _reader.readString();
          break;
        case 2:
          _instance.language = _reader.readString();
          break;
        case 3:
          _instance.punctuate = _reader.readBool();
          break;
        case 4:
          _instance.smartFormat = _reader.readBool();
          break;
        case 5:
          _instance.numerals = _reader.readBool();
          break;
        case 6:
          _instance.measurements = _reader.readBool();
          break;
        case 7:
          _instance.dictation = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudServiceDeepgram.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudServiceDeepgram,
    _writer: BinaryWriter
  ) {
    if (_instance.modelName) {
      _writer.writeString(1, _instance.modelName);
    }
    if (_instance.language) {
      _writer.writeString(2, _instance.language);
    }
    if (_instance.punctuate) {
      _writer.writeBool(3, _instance.punctuate);
    }
    if (_instance.smartFormat) {
      _writer.writeBool(4, _instance.smartFormat);
    }
    if (_instance.numerals) {
      _writer.writeBool(5, _instance.numerals);
    }
    if (_instance.measurements) {
      _writer.writeBool(6, _instance.measurements);
    }
    if (_instance.dictation) {
      _writer.writeBool(7, _instance.dictation);
    }
  }

  private _modelName: string;
  private _language: string;
  private _punctuate: boolean;
  private _smartFormat: boolean;
  private _numerals: boolean;
  private _measurements: boolean;
  private _dictation: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudServiceDeepgram to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tCloudServiceDeepgram.AsObject>) {
    _value = _value || {};
    this.modelName = _value.modelName;
    this.language = _value.language;
    this.punctuate = _value.punctuate;
    this.smartFormat = _value.smartFormat;
    this.numerals = _value.numerals;
    this.measurements = _value.measurements;
    this.dictation = _value.dictation;
    S2tCloudServiceDeepgram.refineValues(this);
  }
  get modelName(): string {
    return this._modelName;
  }
  set modelName(value: string) {
    this._modelName = value;
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get punctuate(): boolean {
    return this._punctuate;
  }
  set punctuate(value: boolean) {
    this._punctuate = value;
  }
  get smartFormat(): boolean {
    return this._smartFormat;
  }
  set smartFormat(value: boolean) {
    this._smartFormat = value;
  }
  get numerals(): boolean {
    return this._numerals;
  }
  set numerals(value: boolean) {
    this._numerals = value;
  }
  get measurements(): boolean {
    return this._measurements;
  }
  set measurements(value: boolean) {
    this._measurements = value;
  }
  get dictation(): boolean {
    return this._dictation;
  }
  set dictation(value: boolean) {
    this._dictation = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudServiceDeepgram.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudServiceDeepgram.AsObject {
    return {
      modelName: this.modelName,
      language: this.language,
      punctuate: this.punctuate,
      smartFormat: this.smartFormat,
      numerals: this.numerals,
      measurements: this.measurements,
      dictation: this.dictation
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudServiceDeepgram.AsProtobufJSON {
    return {
      modelName: this.modelName,
      language: this.language,
      punctuate: this.punctuate,
      smartFormat: this.smartFormat,
      numerals: this.numerals,
      measurements: this.measurements,
      dictation: this.dictation
    };
  }
}
export module S2tCloudServiceDeepgram {
  /**
   * Standard JavaScript object representation for S2tCloudServiceDeepgram
   */
  export interface AsObject {
    modelName: string;
    language: string;
    punctuate: boolean;
    smartFormat: boolean;
    numerals: boolean;
    measurements: boolean;
    dictation: boolean;
  }

  /**
   * Protobuf JSON representation for S2tCloudServiceDeepgram
   */
  export interface AsProtobufJSON {
    modelName: string;
    language: string;
    punctuate: boolean;
    smartFormat: boolean;
    numerals: boolean;
    measurements: boolean;
    dictation: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudServiceGoogle
 */
export class S2tCloudServiceGoogle implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudServiceGoogle';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudServiceGoogle();
    S2tCloudServiceGoogle.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudServiceGoogle) {
    _instance.modelName = _instance.modelName || '';
    _instance.language = _instance.language || '';
    _instance.enableAutomaticPunctuation =
      _instance.enableAutomaticPunctuation || false;
    _instance.enableWordTimeOffsets = _instance.enableWordTimeOffsets || false;
    _instance.enableWordConfidence = _instance.enableWordConfidence || false;
    _instance.transcriptNormalization =
      _instance.transcriptNormalization || false;
    _instance.maxAlternatives = _instance.maxAlternatives || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudServiceGoogle,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.modelName = _reader.readString();
          break;
        case 2:
          _instance.language = _reader.readString();
          break;
        case 3:
          _instance.enableAutomaticPunctuation = _reader.readBool();
          break;
        case 4:
          _instance.enableWordTimeOffsets = _reader.readBool();
          break;
        case 5:
          _instance.enableWordConfidence = _reader.readBool();
          break;
        case 6:
          _instance.transcriptNormalization = _reader.readBool();
          break;
        case 7:
          _instance.maxAlternatives = _reader.readInt32();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudServiceGoogle.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudServiceGoogle,
    _writer: BinaryWriter
  ) {
    if (_instance.modelName) {
      _writer.writeString(1, _instance.modelName);
    }
    if (_instance.language) {
      _writer.writeString(2, _instance.language);
    }
    if (_instance.enableAutomaticPunctuation) {
      _writer.writeBool(3, _instance.enableAutomaticPunctuation);
    }
    if (_instance.enableWordTimeOffsets) {
      _writer.writeBool(4, _instance.enableWordTimeOffsets);
    }
    if (_instance.enableWordConfidence) {
      _writer.writeBool(5, _instance.enableWordConfidence);
    }
    if (_instance.transcriptNormalization) {
      _writer.writeBool(6, _instance.transcriptNormalization);
    }
    if (_instance.maxAlternatives) {
      _writer.writeInt32(7, _instance.maxAlternatives);
    }
  }

  private _modelName: string;
  private _language: string;
  private _enableAutomaticPunctuation: boolean;
  private _enableWordTimeOffsets: boolean;
  private _enableWordConfidence: boolean;
  private _transcriptNormalization: boolean;
  private _maxAlternatives: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudServiceGoogle to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tCloudServiceGoogle.AsObject>) {
    _value = _value || {};
    this.modelName = _value.modelName;
    this.language = _value.language;
    this.enableAutomaticPunctuation = _value.enableAutomaticPunctuation;
    this.enableWordTimeOffsets = _value.enableWordTimeOffsets;
    this.enableWordConfidence = _value.enableWordConfidence;
    this.transcriptNormalization = _value.transcriptNormalization;
    this.maxAlternatives = _value.maxAlternatives;
    S2tCloudServiceGoogle.refineValues(this);
  }
  get modelName(): string {
    return this._modelName;
  }
  set modelName(value: string) {
    this._modelName = value;
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get enableAutomaticPunctuation(): boolean {
    return this._enableAutomaticPunctuation;
  }
  set enableAutomaticPunctuation(value: boolean) {
    this._enableAutomaticPunctuation = value;
  }
  get enableWordTimeOffsets(): boolean {
    return this._enableWordTimeOffsets;
  }
  set enableWordTimeOffsets(value: boolean) {
    this._enableWordTimeOffsets = value;
  }
  get enableWordConfidence(): boolean {
    return this._enableWordConfidence;
  }
  set enableWordConfidence(value: boolean) {
    this._enableWordConfidence = value;
  }
  get transcriptNormalization(): boolean {
    return this._transcriptNormalization;
  }
  set transcriptNormalization(value: boolean) {
    this._transcriptNormalization = value;
  }
  get maxAlternatives(): number {
    return this._maxAlternatives;
  }
  set maxAlternatives(value: number) {
    this._maxAlternatives = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudServiceGoogle.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudServiceGoogle.AsObject {
    return {
      modelName: this.modelName,
      language: this.language,
      enableAutomaticPunctuation: this.enableAutomaticPunctuation,
      enableWordTimeOffsets: this.enableWordTimeOffsets,
      enableWordConfidence: this.enableWordConfidence,
      transcriptNormalization: this.transcriptNormalization,
      maxAlternatives: this.maxAlternatives
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudServiceGoogle.AsProtobufJSON {
    return {
      modelName: this.modelName,
      language: this.language,
      enableAutomaticPunctuation: this.enableAutomaticPunctuation,
      enableWordTimeOffsets: this.enableWordTimeOffsets,
      enableWordConfidence: this.enableWordConfidence,
      transcriptNormalization: this.transcriptNormalization,
      maxAlternatives: this.maxAlternatives
    };
  }
}
export module S2tCloudServiceGoogle {
  /**
   * Standard JavaScript object representation for S2tCloudServiceGoogle
   */
  export interface AsObject {
    modelName: string;
    language: string;
    enableAutomaticPunctuation: boolean;
    enableWordTimeOffsets: boolean;
    enableWordConfidence: boolean;
    transcriptNormalization: boolean;
    maxAlternatives: number;
  }

  /**
   * Protobuf JSON representation for S2tCloudServiceGoogle
   */
  export interface AsProtobufJSON {
    modelName: string;
    language: string;
    enableAutomaticPunctuation: boolean;
    enableWordTimeOffsets: boolean;
    enableWordConfidence: boolean;
    transcriptNormalization: boolean;
    maxAlternatives: number;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tCloudServiceMicrosoft
 */
export class S2tCloudServiceMicrosoft implements GrpcMessage {
  static id = 'ondewo.s2t.S2tCloudServiceMicrosoft';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tCloudServiceMicrosoft();
    S2tCloudServiceMicrosoft.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tCloudServiceMicrosoft) {
    _instance.language = _instance.language || '';
    _instance.useFastTranscriptionApi =
      _instance.useFastTranscriptionApi || false;
    _instance.useDetailedOutputFormat =
      _instance.useDetailedOutputFormat || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tCloudServiceMicrosoft,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.language = _reader.readString();
          break;
        case 2:
          _instance.useFastTranscriptionApi = _reader.readBool();
          break;
        case 3:
          _instance.useDetailedOutputFormat = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tCloudServiceMicrosoft.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tCloudServiceMicrosoft,
    _writer: BinaryWriter
  ) {
    if (_instance.language) {
      _writer.writeString(1, _instance.language);
    }
    if (_instance.useFastTranscriptionApi) {
      _writer.writeBool(2, _instance.useFastTranscriptionApi);
    }
    if (_instance.useDetailedOutputFormat) {
      _writer.writeBool(3, _instance.useDetailedOutputFormat);
    }
  }

  private _language: string;
  private _useFastTranscriptionApi: boolean;
  private _useDetailedOutputFormat: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tCloudServiceMicrosoft to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tCloudServiceMicrosoft.AsObject>) {
    _value = _value || {};
    this.language = _value.language;
    this.useFastTranscriptionApi = _value.useFastTranscriptionApi;
    this.useDetailedOutputFormat = _value.useDetailedOutputFormat;
    S2tCloudServiceMicrosoft.refineValues(this);
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get useFastTranscriptionApi(): boolean {
    return this._useFastTranscriptionApi;
  }
  set useFastTranscriptionApi(value: boolean) {
    this._useFastTranscriptionApi = value;
  }
  get useDetailedOutputFormat(): boolean {
    return this._useDetailedOutputFormat;
  }
  set useDetailedOutputFormat(value: boolean) {
    this._useDetailedOutputFormat = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tCloudServiceMicrosoft.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tCloudServiceMicrosoft.AsObject {
    return {
      language: this.language,
      useFastTranscriptionApi: this.useFastTranscriptionApi,
      useDetailedOutputFormat: this.useDetailedOutputFormat
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tCloudServiceMicrosoft.AsProtobufJSON {
    return {
      language: this.language,
      useFastTranscriptionApi: this.useFastTranscriptionApi,
      useDetailedOutputFormat: this.useDetailedOutputFormat
    };
  }
}
export module S2tCloudServiceMicrosoft {
  /**
   * Standard JavaScript object representation for S2tCloudServiceMicrosoft
   */
  export interface AsObject {
    language: string;
    useFastTranscriptionApi: boolean;
    useDetailedOutputFormat: boolean;
  }

  /**
   * Protobuf JSON representation for S2tCloudServiceMicrosoft
   */
  export interface AsProtobufJSON {
    language: string;
    useFastTranscriptionApi: boolean;
    useDetailedOutputFormat: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.Whisper
 */
export class Whisper implements GrpcMessage {
  static id = 'ondewo.s2t.Whisper';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Whisper();
    Whisper.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Whisper) {
    _instance.modelPath = _instance.modelPath || '';
    _instance.useGpu = _instance.useGpu || false;
    _instance.language = _instance.language || '';
    _instance.task = _instance.task || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Whisper,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.modelPath = _reader.readString();
          break;
        case 2:
          _instance.useGpu = _reader.readBool();
          break;
        case 3:
          _instance.language = _reader.readString();
          break;
        case 4:
          _instance.task = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    Whisper.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: Whisper, _writer: BinaryWriter) {
    if (_instance.modelPath) {
      _writer.writeString(1, _instance.modelPath);
    }
    if (_instance.useGpu) {
      _writer.writeBool(2, _instance.useGpu);
    }
    if (_instance.language) {
      _writer.writeString(3, _instance.language);
    }
    if (_instance.task) {
      _writer.writeString(4, _instance.task);
    }
  }

  private _modelPath: string;
  private _useGpu: boolean;
  private _language: string;
  private _task: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Whisper to deeply clone from
   */
  constructor(_value?: RecursivePartial<Whisper.AsObject>) {
    _value = _value || {};
    this.modelPath = _value.modelPath;
    this.useGpu = _value.useGpu;
    this.language = _value.language;
    this.task = _value.task;
    Whisper.refineValues(this);
  }
  get modelPath(): string {
    return this._modelPath;
  }
  set modelPath(value: string) {
    this._modelPath = value;
  }
  get useGpu(): boolean {
    return this._useGpu;
  }
  set useGpu(value: boolean) {
    this._useGpu = value;
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get task(): string {
    return this._task;
  }
  set task(value: string) {
    this._task = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Whisper.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Whisper.AsObject {
    return {
      modelPath: this.modelPath,
      useGpu: this.useGpu,
      language: this.language,
      task: this.task
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Whisper.AsProtobufJSON {
    return {
      modelPath: this.modelPath,
      useGpu: this.useGpu,
      language: this.language,
      task: this.task
    };
  }
}
export module Whisper {
  /**
   * Standard JavaScript object representation for Whisper
   */
  export interface AsObject {
    modelPath: string;
    useGpu: boolean;
    language: string;
    task: string;
  }

  /**
   * Protobuf JSON representation for Whisper
   */
  export interface AsProtobufJSON {
    modelPath: string;
    useGpu: boolean;
    language: string;
    task: string;
  }
}

/**
 * Message implementation for ondewo.s2t.WhisperTriton
 */
export class WhisperTriton implements GrpcMessage {
  static id = 'ondewo.s2t.WhisperTriton';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new WhisperTriton();
    WhisperTriton.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: WhisperTriton) {
    _instance.processorPath = _instance.processorPath || '';
    _instance.tritonModelName = _instance.tritonModelName || '';
    _instance.tritonModelVersion = _instance.tritonModelVersion || '';
    _instance.checkStatusTimeout = _instance.checkStatusTimeout || '0';
    _instance.language = _instance.language || '';
    _instance.task = _instance.task || '';
    _instance.tritonServerHost = _instance.tritonServerHost || '';
    _instance.tritonServerPort = _instance.tritonServerPort || '0';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: WhisperTriton,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.processorPath = _reader.readString();
          break;
        case 2:
          _instance.tritonModelName = _reader.readString();
          break;
        case 3:
          _instance.tritonModelVersion = _reader.readString();
          break;
        case 4:
          _instance.checkStatusTimeout = _reader.readInt64String();
          break;
        case 5:
          _instance.language = _reader.readString();
          break;
        case 6:
          _instance.task = _reader.readString();
          break;
        case 7:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 8:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    WhisperTriton.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: WhisperTriton,
    _writer: BinaryWriter
  ) {
    if (_instance.processorPath) {
      _writer.writeString(1, _instance.processorPath);
    }
    if (_instance.tritonModelName) {
      _writer.writeString(2, _instance.tritonModelName);
    }
    if (_instance.tritonModelVersion) {
      _writer.writeString(3, _instance.tritonModelVersion);
    }
    if (_instance.checkStatusTimeout) {
      _writer.writeInt64String(4, _instance.checkStatusTimeout);
    }
    if (_instance.language) {
      _writer.writeString(5, _instance.language);
    }
    if (_instance.task) {
      _writer.writeString(6, _instance.task);
    }
    if (_instance.tritonServerHost) {
      _writer.writeString(7, _instance.tritonServerHost);
    }
    if (_instance.tritonServerPort) {
      _writer.writeInt64String(8, _instance.tritonServerPort);
    }
  }

  private _processorPath: string;
  private _tritonModelName: string;
  private _tritonModelVersion: string;
  private _checkStatusTimeout: string;
  private _language: string;
  private _task: string;
  private _tritonServerHost: string;
  private _tritonServerPort: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of WhisperTriton to deeply clone from
   */
  constructor(_value?: RecursivePartial<WhisperTriton.AsObject>) {
    _value = _value || {};
    this.processorPath = _value.processorPath;
    this.tritonModelName = _value.tritonModelName;
    this.tritonModelVersion = _value.tritonModelVersion;
    this.checkStatusTimeout = _value.checkStatusTimeout;
    this.language = _value.language;
    this.task = _value.task;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    WhisperTriton.refineValues(this);
  }
  get processorPath(): string {
    return this._processorPath;
  }
  set processorPath(value: string) {
    this._processorPath = value;
  }
  get tritonModelName(): string {
    return this._tritonModelName;
  }
  set tritonModelName(value: string) {
    this._tritonModelName = value;
  }
  get tritonModelVersion(): string {
    return this._tritonModelVersion;
  }
  set tritonModelVersion(value: string) {
    this._tritonModelVersion = value;
  }
  get checkStatusTimeout(): string {
    return this._checkStatusTimeout;
  }
  set checkStatusTimeout(value: string) {
    this._checkStatusTimeout = value;
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get task(): string {
    return this._task;
  }
  set task(value: string) {
    this._task = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    WhisperTriton.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): WhisperTriton.AsObject {
    return {
      processorPath: this.processorPath,
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      language: this.language,
      task: this.task,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): WhisperTriton.AsProtobufJSON {
    return {
      processorPath: this.processorPath,
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      language: this.language,
      task: this.task,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }
}
export module WhisperTriton {
  /**
   * Standard JavaScript object representation for WhisperTriton
   */
  export interface AsObject {
    processorPath: string;
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: string;
    language: string;
    task: string;
    tritonServerHost: string;
    tritonServerPort: string;
  }

  /**
   * Protobuf JSON representation for WhisperTriton
   */
  export interface AsProtobufJSON {
    processorPath: string;
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: string;
    language: string;
    task: string;
    tritonServerHost: string;
    tritonServerPort: string;
  }
}

/**
 * Message implementation for ondewo.s2t.Wav2Vec
 */
export class Wav2Vec implements GrpcMessage {
  static id = 'ondewo.s2t.Wav2Vec';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Wav2Vec();
    Wav2Vec.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Wav2Vec) {
    _instance.modelPath = _instance.modelPath || '';
    _instance.useGpu = _instance.useGpu || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Wav2Vec,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.modelPath = _reader.readString();
          break;
        case 2:
          _instance.useGpu = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    Wav2Vec.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: Wav2Vec, _writer: BinaryWriter) {
    if (_instance.modelPath) {
      _writer.writeString(1, _instance.modelPath);
    }
    if (_instance.useGpu) {
      _writer.writeBool(2, _instance.useGpu);
    }
  }

  private _modelPath: string;
  private _useGpu: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Wav2Vec to deeply clone from
   */
  constructor(_value?: RecursivePartial<Wav2Vec.AsObject>) {
    _value = _value || {};
    this.modelPath = _value.modelPath;
    this.useGpu = _value.useGpu;
    Wav2Vec.refineValues(this);
  }
  get modelPath(): string {
    return this._modelPath;
  }
  set modelPath(value: string) {
    this._modelPath = value;
  }
  get useGpu(): boolean {
    return this._useGpu;
  }
  set useGpu(value: boolean) {
    this._useGpu = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Wav2Vec.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Wav2Vec.AsObject {
    return {
      modelPath: this.modelPath,
      useGpu: this.useGpu
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Wav2Vec.AsProtobufJSON {
    return {
      modelPath: this.modelPath,
      useGpu: this.useGpu
    };
  }
}
export module Wav2Vec {
  /**
   * Standard JavaScript object representation for Wav2Vec
   */
  export interface AsObject {
    modelPath: string;
    useGpu: boolean;
  }

  /**
   * Protobuf JSON representation for Wav2Vec
   */
  export interface AsProtobufJSON {
    modelPath: string;
    useGpu: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.Wav2VecTriton
 */
export class Wav2VecTriton implements GrpcMessage {
  static id = 'ondewo.s2t.Wav2VecTriton';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Wav2VecTriton();
    Wav2VecTriton.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Wav2VecTriton) {
    _instance.processorPath = _instance.processorPath || '';
    _instance.tritonModelName = _instance.tritonModelName || '';
    _instance.tritonModelVersion = _instance.tritonModelVersion || '';
    _instance.checkStatusTimeout = _instance.checkStatusTimeout || '0';
    _instance.tritonServerHost = _instance.tritonServerHost || '';
    _instance.tritonServerPort = _instance.tritonServerPort || '0';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Wav2VecTriton,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.processorPath = _reader.readString();
          break;
        case 2:
          _instance.tritonModelName = _reader.readString();
          break;
        case 3:
          _instance.tritonModelVersion = _reader.readString();
          break;
        case 4:
          _instance.checkStatusTimeout = _reader.readInt64String();
          break;
        case 5:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 6:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    Wav2VecTriton.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: Wav2VecTriton,
    _writer: BinaryWriter
  ) {
    if (_instance.processorPath) {
      _writer.writeString(1, _instance.processorPath);
    }
    if (_instance.tritonModelName) {
      _writer.writeString(2, _instance.tritonModelName);
    }
    if (_instance.tritonModelVersion) {
      _writer.writeString(3, _instance.tritonModelVersion);
    }
    if (_instance.checkStatusTimeout) {
      _writer.writeInt64String(4, _instance.checkStatusTimeout);
    }
    if (_instance.tritonServerHost) {
      _writer.writeString(5, _instance.tritonServerHost);
    }
    if (_instance.tritonServerPort) {
      _writer.writeInt64String(6, _instance.tritonServerPort);
    }
  }

  private _processorPath: string;
  private _tritonModelName: string;
  private _tritonModelVersion: string;
  private _checkStatusTimeout: string;
  private _tritonServerHost: string;
  private _tritonServerPort: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Wav2VecTriton to deeply clone from
   */
  constructor(_value?: RecursivePartial<Wav2VecTriton.AsObject>) {
    _value = _value || {};
    this.processorPath = _value.processorPath;
    this.tritonModelName = _value.tritonModelName;
    this.tritonModelVersion = _value.tritonModelVersion;
    this.checkStatusTimeout = _value.checkStatusTimeout;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    Wav2VecTriton.refineValues(this);
  }
  get processorPath(): string {
    return this._processorPath;
  }
  set processorPath(value: string) {
    this._processorPath = value;
  }
  get tritonModelName(): string {
    return this._tritonModelName;
  }
  set tritonModelName(value: string) {
    this._tritonModelName = value;
  }
  get tritonModelVersion(): string {
    return this._tritonModelVersion;
  }
  set tritonModelVersion(value: string) {
    this._tritonModelVersion = value;
  }
  get checkStatusTimeout(): string {
    return this._checkStatusTimeout;
  }
  set checkStatusTimeout(value: string) {
    this._checkStatusTimeout = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Wav2VecTriton.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Wav2VecTriton.AsObject {
    return {
      processorPath: this.processorPath,
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Wav2VecTriton.AsProtobufJSON {
    return {
      processorPath: this.processorPath,
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }
}
export module Wav2VecTriton {
  /**
   * Standard JavaScript object representation for Wav2VecTriton
   */
  export interface AsObject {
    processorPath: string;
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: string;
    tritonServerHost: string;
    tritonServerPort: string;
  }

  /**
   * Protobuf JSON representation for Wav2VecTriton
   */
  export interface AsProtobufJSON {
    processorPath: string;
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: string;
    tritonServerHost: string;
    tritonServerPort: string;
  }
}

/**
 * Message implementation for ondewo.s2t.Parakeet
 */
export class Parakeet implements GrpcMessage {
  static id = 'ondewo.s2t.Parakeet';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Parakeet();
    Parakeet.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Parakeet) {
    _instance.tritonModelName = _instance.tritonModelName || '';
    _instance.tritonModelVersion = _instance.tritonModelVersion || '';
    _instance.checkStatusTimeout = _instance.checkStatusTimeout || '0';
    _instance.tritonServerHost = _instance.tritonServerHost || '';
    _instance.tritonServerPort = _instance.tritonServerPort || '0';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Parakeet,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.tritonModelName = _reader.readString();
          break;
        case 2:
          _instance.tritonModelVersion = _reader.readString();
          break;
        case 3:
          _instance.checkStatusTimeout = _reader.readInt64String();
          break;
        case 4:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 5:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    Parakeet.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: Parakeet, _writer: BinaryWriter) {
    if (_instance.tritonModelName) {
      _writer.writeString(1, _instance.tritonModelName);
    }
    if (_instance.tritonModelVersion) {
      _writer.writeString(2, _instance.tritonModelVersion);
    }
    if (_instance.checkStatusTimeout) {
      _writer.writeInt64String(3, _instance.checkStatusTimeout);
    }
    if (_instance.tritonServerHost) {
      _writer.writeString(4, _instance.tritonServerHost);
    }
    if (_instance.tritonServerPort) {
      _writer.writeInt64String(5, _instance.tritonServerPort);
    }
  }

  private _tritonModelName: string;
  private _tritonModelVersion: string;
  private _checkStatusTimeout: string;
  private _tritonServerHost: string;
  private _tritonServerPort: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Parakeet to deeply clone from
   */
  constructor(_value?: RecursivePartial<Parakeet.AsObject>) {
    _value = _value || {};
    this.tritonModelName = _value.tritonModelName;
    this.tritonModelVersion = _value.tritonModelVersion;
    this.checkStatusTimeout = _value.checkStatusTimeout;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    Parakeet.refineValues(this);
  }
  get tritonModelName(): string {
    return this._tritonModelName;
  }
  set tritonModelName(value: string) {
    this._tritonModelName = value;
  }
  get tritonModelVersion(): string {
    return this._tritonModelVersion;
  }
  set tritonModelVersion(value: string) {
    this._tritonModelVersion = value;
  }
  get checkStatusTimeout(): string {
    return this._checkStatusTimeout;
  }
  set checkStatusTimeout(value: string) {
    this._checkStatusTimeout = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Parakeet.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Parakeet.AsObject {
    return {
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Parakeet.AsProtobufJSON {
    return {
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }
}
export module Parakeet {
  /**
   * Standard JavaScript object representation for Parakeet
   */
  export interface AsObject {
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: string;
    tritonServerHost: string;
    tritonServerPort: string;
  }

  /**
   * Protobuf JSON representation for Parakeet
   */
  export interface AsProtobufJSON {
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: string;
    tritonServerHost: string;
    tritonServerPort: string;
  }
}

/**
 * Message implementation for ondewo.s2t.NemotronStreaming
 */
export class NemotronStreaming implements GrpcMessage {
  static id = 'ondewo.s2t.NemotronStreaming';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new NemotronStreaming();
    NemotronStreaming.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: NemotronStreaming) {
    _instance.tritonModelName = _instance.tritonModelName || '';
    _instance.offlineTritonModelName = _instance.offlineTritonModelName || '';
    _instance.tritonServerHost = _instance.tritonServerHost || '';
    _instance.finalFromOffline = _instance.finalFromOffline || false;
    _instance.applyTranscribeNotFinalPeriod =
      _instance.applyTranscribeNotFinalPeriod || false;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: NemotronStreaming,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.tritonModelName = _reader.readString();
          break;
        case 2:
          _instance.tritonModelVersion = _reader.readString();
          break;
        case 3:
          _instance.offlineTritonModelName = _reader.readString();
          break;
        case 4:
          _instance.offlineTritonModelVersion = _reader.readString();
          break;
        case 5:
          _instance.checkStatusTimeout = _reader.readInt64String();
          break;
        case 6:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 7:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        case 8:
          _instance.language = _reader.readString();
          break;
        case 9:
          _instance.lookahead = _reader.readInt64String();
          break;
        case 10:
          _instance.wordTiming = _reader.readString();
          break;
        case 11:
          _instance.finalFromOffline = _reader.readBool();
          break;
        case 12:
          _instance.applyTranscribeNotFinalPeriod = _reader.readBool();
          break;
        case 13:
          _instance.requestTimeoutSeconds = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    NemotronStreaming.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: NemotronStreaming,
    _writer: BinaryWriter
  ) {
    if (_instance.tritonModelName) {
      _writer.writeString(1, _instance.tritonModelName);
    }
    if (
      _instance.tritonModelVersion !== undefined &&
      _instance.tritonModelVersion !== null
    ) {
      _writer.writeString(2, _instance.tritonModelVersion);
    }
    if (_instance.offlineTritonModelName) {
      _writer.writeString(3, _instance.offlineTritonModelName);
    }
    if (
      _instance.offlineTritonModelVersion !== undefined &&
      _instance.offlineTritonModelVersion !== null
    ) {
      _writer.writeString(4, _instance.offlineTritonModelVersion);
    }
    if (
      _instance.checkStatusTimeout !== undefined &&
      _instance.checkStatusTimeout !== null
    ) {
      _writer.writeInt64String(5, _instance.checkStatusTimeout);
    }
    if (_instance.tritonServerHost) {
      _writer.writeString(6, _instance.tritonServerHost);
    }
    if (
      _instance.tritonServerPort !== undefined &&
      _instance.tritonServerPort !== null
    ) {
      _writer.writeInt64String(7, _instance.tritonServerPort);
    }
    if (_instance.language !== undefined && _instance.language !== null) {
      _writer.writeString(8, _instance.language);
    }
    if (_instance.lookahead !== undefined && _instance.lookahead !== null) {
      _writer.writeInt64String(9, _instance.lookahead);
    }
    if (_instance.wordTiming !== undefined && _instance.wordTiming !== null) {
      _writer.writeString(10, _instance.wordTiming);
    }
    if (_instance.finalFromOffline) {
      _writer.writeBool(11, _instance.finalFromOffline);
    }
    if (_instance.applyTranscribeNotFinalPeriod) {
      _writer.writeBool(12, _instance.applyTranscribeNotFinalPeriod);
    }
    if (
      _instance.requestTimeoutSeconds !== undefined &&
      _instance.requestTimeoutSeconds !== null
    ) {
      _writer.writeFloat(13, _instance.requestTimeoutSeconds);
    }
  }

  private _tritonModelName: string;
  private _tritonModelVersion: string;
  private _offlineTritonModelName: string;
  private _offlineTritonModelVersion: string;
  private _checkStatusTimeout: string;
  private _tritonServerHost: string;
  private _tritonServerPort: string;
  private _language: string;
  private _lookahead: string;
  private _wordTiming: string;
  private _finalFromOffline: boolean;
  private _applyTranscribeNotFinalPeriod: boolean;
  private _requestTimeoutSeconds: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of NemotronStreaming to deeply clone from
   */
  constructor(_value?: RecursivePartial<NemotronStreaming.AsObject>) {
    _value = _value || {};
    this.tritonModelName = _value.tritonModelName;
    this.tritonModelVersion = _value.tritonModelVersion;
    this.offlineTritonModelName = _value.offlineTritonModelName;
    this.offlineTritonModelVersion = _value.offlineTritonModelVersion;
    this.checkStatusTimeout = _value.checkStatusTimeout;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    this.language = _value.language;
    this.lookahead = _value.lookahead;
    this.wordTiming = _value.wordTiming;
    this.finalFromOffline = _value.finalFromOffline;
    this.applyTranscribeNotFinalPeriod = _value.applyTranscribeNotFinalPeriod;
    this.requestTimeoutSeconds = _value.requestTimeoutSeconds;
    NemotronStreaming.refineValues(this);
  }
  get tritonModelName(): string {
    return this._tritonModelName;
  }
  set tritonModelName(value: string) {
    this._tritonModelName = value;
  }
  get tritonModelVersion(): string {
    return this._tritonModelVersion;
  }
  set tritonModelVersion(value: string) {
    this._tritonModelVersion = value;
  }
  get offlineTritonModelName(): string {
    return this._offlineTritonModelName;
  }
  set offlineTritonModelName(value: string) {
    this._offlineTritonModelName = value;
  }
  get offlineTritonModelVersion(): string {
    return this._offlineTritonModelVersion;
  }
  set offlineTritonModelVersion(value: string) {
    this._offlineTritonModelVersion = value;
  }
  get checkStatusTimeout(): string {
    return this._checkStatusTimeout;
  }
  set checkStatusTimeout(value: string) {
    this._checkStatusTimeout = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get lookahead(): string {
    return this._lookahead;
  }
  set lookahead(value: string) {
    this._lookahead = value;
  }
  get wordTiming(): string {
    return this._wordTiming;
  }
  set wordTiming(value: string) {
    this._wordTiming = value;
  }
  get finalFromOffline(): boolean {
    return this._finalFromOffline;
  }
  set finalFromOffline(value: boolean) {
    this._finalFromOffline = value;
  }
  get applyTranscribeNotFinalPeriod(): boolean {
    return this._applyTranscribeNotFinalPeriod;
  }
  set applyTranscribeNotFinalPeriod(value: boolean) {
    this._applyTranscribeNotFinalPeriod = value;
  }
  get requestTimeoutSeconds(): number {
    return this._requestTimeoutSeconds;
  }
  set requestTimeoutSeconds(value: number) {
    this._requestTimeoutSeconds = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    NemotronStreaming.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): NemotronStreaming.AsObject {
    return {
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      offlineTritonModelName: this.offlineTritonModelName,
      offlineTritonModelVersion: this.offlineTritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort,
      language: this.language,
      lookahead: this.lookahead,
      wordTiming: this.wordTiming,
      finalFromOffline: this.finalFromOffline,
      applyTranscribeNotFinalPeriod: this.applyTranscribeNotFinalPeriod,
      requestTimeoutSeconds: this.requestTimeoutSeconds
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): NemotronStreaming.AsProtobufJSON {
    return {
      tritonModelName: this.tritonModelName,
      tritonModelVersion: this.tritonModelVersion,
      offlineTritonModelName: this.offlineTritonModelName,
      offlineTritonModelVersion: this.offlineTritonModelVersion,
      checkStatusTimeout: this.checkStatusTimeout,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort,
      language: this.language,
      lookahead: this.lookahead,
      wordTiming: this.wordTiming,
      finalFromOffline: this.finalFromOffline,
      applyTranscribeNotFinalPeriod: this.applyTranscribeNotFinalPeriod,
      requestTimeoutSeconds: this.requestTimeoutSeconds
    };
  }
}
export module NemotronStreaming {
  /**
   * Standard JavaScript object representation for NemotronStreaming
   */
  export interface AsObject {
    tritonModelName: string;
    tritonModelVersion: string;
    offlineTritonModelName: string;
    offlineTritonModelVersion: string;
    checkStatusTimeout: string;
    tritonServerHost: string;
    tritonServerPort: string;
    language: string;
    lookahead: string;
    wordTiming: string;
    finalFromOffline: boolean;
    applyTranscribeNotFinalPeriod: boolean;
    requestTimeoutSeconds: number;
  }

  /**
   * Protobuf JSON representation for NemotronStreaming
   */
  export interface AsProtobufJSON {
    tritonModelName: string;
    tritonModelVersion: string;
    offlineTritonModelName: string;
    offlineTritonModelVersion: string;
    checkStatusTimeout: string;
    tritonServerHost: string;
    tritonServerPort: string;
    language: string;
    lookahead: string;
    wordTiming: string;
    finalFromOffline: boolean;
    applyTranscribeNotFinalPeriod: boolean;
    requestTimeoutSeconds: number;
  }
}

/**
 * Message implementation for ondewo.s2t.PtFiles
 */
export class PtFiles implements GrpcMessage {
  static id = 'ondewo.s2t.PtFiles';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new PtFiles();
    PtFiles.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: PtFiles) {
    _instance.path = _instance.path || '';
    _instance.step = _instance.step || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: PtFiles,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.path = _reader.readString();
          break;
        case 2:
          _instance.step = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    PtFiles.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: PtFiles, _writer: BinaryWriter) {
    if (_instance.path) {
      _writer.writeString(1, _instance.path);
    }
    if (_instance.step) {
      _writer.writeString(2, _instance.step);
    }
  }

  private _path: string;
  private _step: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of PtFiles to deeply clone from
   */
  constructor(_value?: RecursivePartial<PtFiles.AsObject>) {
    _value = _value || {};
    this.path = _value.path;
    this.step = _value.step;
    PtFiles.refineValues(this);
  }
  get path(): string {
    return this._path;
  }
  set path(value: string) {
    this._path = value;
  }
  get step(): string {
    return this._step;
  }
  set step(value: string) {
    this._step = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    PtFiles.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): PtFiles.AsObject {
    return {
      path: this.path,
      step: this.step
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): PtFiles.AsProtobufJSON {
    return {
      path: this.path,
      step: this.step
    };
  }
}
export module PtFiles {
  /**
   * Standard JavaScript object representation for PtFiles
   */
  export interface AsObject {
    path: string;
    step: string;
  }

  /**
   * Protobuf JSON representation for PtFiles
   */
  export interface AsProtobufJSON {
    path: string;
    step: string;
  }
}

/**
 * Message implementation for ondewo.s2t.CkptFile
 */
export class CkptFile implements GrpcMessage {
  static id = 'ondewo.s2t.CkptFile';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new CkptFile();
    CkptFile.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: CkptFile) {
    _instance.path = _instance.path || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: CkptFile,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.path = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    CkptFile.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: CkptFile, _writer: BinaryWriter) {
    if (_instance.path) {
      _writer.writeString(1, _instance.path);
    }
  }

  private _path: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of CkptFile to deeply clone from
   */
  constructor(_value?: RecursivePartial<CkptFile.AsObject>) {
    _value = _value || {};
    this.path = _value.path;
    CkptFile.refineValues(this);
  }
  get path(): string {
    return this._path;
  }
  set path(value: string) {
    this._path = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    CkptFile.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): CkptFile.AsObject {
    return {
      path: this.path
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): CkptFile.AsProtobufJSON {
    return {
      path: this.path
    };
  }
}
export module CkptFile {
  /**
   * Standard JavaScript object representation for CkptFile
   */
  export interface AsObject {
    path: string;
  }

  /**
   * Protobuf JSON representation for CkptFile
   */
  export interface AsProtobufJSON {
    path: string;
  }
}

/**
 * Message implementation for ondewo.s2t.LanguageModels
 */
export class LanguageModels implements GrpcMessage {
  static id = 'ondewo.s2t.LanguageModels';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new LanguageModels();
    LanguageModels.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: LanguageModels) {
    _instance.path = _instance.path || '';
    _instance.beamSize = _instance.beamSize || '0';
    _instance.defaultLm = _instance.defaultLm || '';
    _instance.beamSearchScorerAlpha = _instance.beamSearchScorerAlpha || 0;
    _instance.beamSearchScorerBeta = _instance.beamSearchScorerBeta || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: LanguageModels,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.path = _reader.readString();
          break;
        case 2:
          _instance.beamSize = _reader.readInt64String();
          break;
        case 3:
          _instance.defaultLm = _reader.readString();
          break;
        case 4:
          _instance.beamSearchScorerAlpha = _reader.readFloat();
          break;
        case 5:
          _instance.beamSearchScorerBeta = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    LanguageModels.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: LanguageModels,
    _writer: BinaryWriter
  ) {
    if (_instance.path) {
      _writer.writeString(1, _instance.path);
    }
    if (_instance.beamSize) {
      _writer.writeInt64String(2, _instance.beamSize);
    }
    if (_instance.defaultLm) {
      _writer.writeString(3, _instance.defaultLm);
    }
    if (_instance.beamSearchScorerAlpha) {
      _writer.writeFloat(4, _instance.beamSearchScorerAlpha);
    }
    if (_instance.beamSearchScorerBeta) {
      _writer.writeFloat(5, _instance.beamSearchScorerBeta);
    }
  }

  private _path: string;
  private _beamSize: string;
  private _defaultLm: string;
  private _beamSearchScorerAlpha: number;
  private _beamSearchScorerBeta: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of LanguageModels to deeply clone from
   */
  constructor(_value?: RecursivePartial<LanguageModels.AsObject>) {
    _value = _value || {};
    this.path = _value.path;
    this.beamSize = _value.beamSize;
    this.defaultLm = _value.defaultLm;
    this.beamSearchScorerAlpha = _value.beamSearchScorerAlpha;
    this.beamSearchScorerBeta = _value.beamSearchScorerBeta;
    LanguageModels.refineValues(this);
  }
  get path(): string {
    return this._path;
  }
  set path(value: string) {
    this._path = value;
  }
  get beamSize(): string {
    return this._beamSize;
  }
  set beamSize(value: string) {
    this._beamSize = value;
  }
  get defaultLm(): string {
    return this._defaultLm;
  }
  set defaultLm(value: string) {
    this._defaultLm = value;
  }
  get beamSearchScorerAlpha(): number {
    return this._beamSearchScorerAlpha;
  }
  set beamSearchScorerAlpha(value: number) {
    this._beamSearchScorerAlpha = value;
  }
  get beamSearchScorerBeta(): number {
    return this._beamSearchScorerBeta;
  }
  set beamSearchScorerBeta(value: number) {
    this._beamSearchScorerBeta = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    LanguageModels.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): LanguageModels.AsObject {
    return {
      path: this.path,
      beamSize: this.beamSize,
      defaultLm: this.defaultLm,
      beamSearchScorerAlpha: this.beamSearchScorerAlpha,
      beamSearchScorerBeta: this.beamSearchScorerBeta
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): LanguageModels.AsProtobufJSON {
    return {
      path: this.path,
      beamSize: this.beamSize,
      defaultLm: this.defaultLm,
      beamSearchScorerAlpha: this.beamSearchScorerAlpha,
      beamSearchScorerBeta: this.beamSearchScorerBeta
    };
  }
}
export module LanguageModels {
  /**
   * Standard JavaScript object representation for LanguageModels
   */
  export interface AsObject {
    path: string;
    beamSize: string;
    defaultLm: string;
    beamSearchScorerAlpha: number;
    beamSearchScorerBeta: number;
  }

  /**
   * Protobuf JSON representation for LanguageModels
   */
  export interface AsProtobufJSON {
    path: string;
    beamSize: string;
    defaultLm: string;
    beamSearchScorerAlpha: number;
    beamSearchScorerBeta: number;
  }
}

/**
 * Message implementation for ondewo.s2t.StreamingServer
 */
export class StreamingServer implements GrpcMessage {
  static id = 'ondewo.s2t.StreamingServer';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new StreamingServer();
    StreamingServer.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: StreamingServer) {
    _instance.host = _instance.host || '';
    _instance.port = _instance.port || '0';
    _instance.outputStyle = _instance.outputStyle || '';
    _instance.streamingSpeechRecognition =
      _instance.streamingSpeechRecognition || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: StreamingServer,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.host = _reader.readString();
          break;
        case 2:
          _instance.port = _reader.readInt64String();
          break;
        case 3:
          _instance.outputStyle = _reader.readString();
          break;
        case 4:
          _instance.streamingSpeechRecognition = new StreamingSpeechRecognition();
          _reader.readMessage(
            _instance.streamingSpeechRecognition,
            StreamingSpeechRecognition.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    StreamingServer.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: StreamingServer,
    _writer: BinaryWriter
  ) {
    if (_instance.host) {
      _writer.writeString(1, _instance.host);
    }
    if (_instance.port) {
      _writer.writeInt64String(2, _instance.port);
    }
    if (_instance.outputStyle) {
      _writer.writeString(3, _instance.outputStyle);
    }
    if (_instance.streamingSpeechRecognition) {
      _writer.writeMessage(
        4,
        _instance.streamingSpeechRecognition as any,
        StreamingSpeechRecognition.serializeBinaryToWriter
      );
    }
  }

  private _host: string;
  private _port: string;
  private _outputStyle: string;
  private _streamingSpeechRecognition?: StreamingSpeechRecognition;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of StreamingServer to deeply clone from
   */
  constructor(_value?: RecursivePartial<StreamingServer.AsObject>) {
    _value = _value || {};
    this.host = _value.host;
    this.port = _value.port;
    this.outputStyle = _value.outputStyle;
    this.streamingSpeechRecognition = _value.streamingSpeechRecognition
      ? new StreamingSpeechRecognition(_value.streamingSpeechRecognition)
      : undefined;
    StreamingServer.refineValues(this);
  }
  get host(): string {
    return this._host;
  }
  set host(value: string) {
    this._host = value;
  }
  get port(): string {
    return this._port;
  }
  set port(value: string) {
    this._port = value;
  }
  get outputStyle(): string {
    return this._outputStyle;
  }
  set outputStyle(value: string) {
    this._outputStyle = value;
  }
  get streamingSpeechRecognition(): StreamingSpeechRecognition | undefined {
    return this._streamingSpeechRecognition;
  }
  set streamingSpeechRecognition(
    value: StreamingSpeechRecognition | undefined
  ) {
    this._streamingSpeechRecognition = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    StreamingServer.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): StreamingServer.AsObject {
    return {
      host: this.host,
      port: this.port,
      outputStyle: this.outputStyle,
      streamingSpeechRecognition: this.streamingSpeechRecognition
        ? this.streamingSpeechRecognition.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): StreamingServer.AsProtobufJSON {
    return {
      host: this.host,
      port: this.port,
      outputStyle: this.outputStyle,
      streamingSpeechRecognition: this.streamingSpeechRecognition
        ? this.streamingSpeechRecognition.toProtobufJSON(options)
        : null
    };
  }
}
export module StreamingServer {
  /**
   * Standard JavaScript object representation for StreamingServer
   */
  export interface AsObject {
    host: string;
    port: string;
    outputStyle: string;
    streamingSpeechRecognition?: StreamingSpeechRecognition.AsObject;
  }

  /**
   * Protobuf JSON representation for StreamingServer
   */
  export interface AsProtobufJSON {
    host: string;
    port: string;
    outputStyle: string;
    streamingSpeechRecognition: StreamingSpeechRecognition.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.StreamingSpeechRecognition
 */
export class StreamingSpeechRecognition implements GrpcMessage {
  static id = 'ondewo.s2t.StreamingSpeechRecognition';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new StreamingSpeechRecognition();
    StreamingSpeechRecognition.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: StreamingSpeechRecognition) {
    _instance.decodingMethod = _instance.decodingMethod || '';
    _instance.samplingRate = _instance.samplingRate || '0';
    _instance.minAudioChunkSize = _instance.minAudioChunkSize || '0';
    _instance.nextChunkTimeout = _instance.nextChunkTimeout || 0;
    _instance.turnDetection = _instance.turnDetection || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: StreamingSpeechRecognition,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.transcribeNotFinal = _reader.readBool();
          break;
        case 2:
          _instance.decodingMethod = _reader.readString();
          break;
        case 3:
          _instance.samplingRate = _reader.readInt64String();
          break;
        case 4:
          _instance.minAudioChunkSize = _reader.readInt64String();
          break;
        case 5:
          _instance.nextChunkTimeout = _reader.readFloat();
          break;
        case 6:
          _instance.turnDetection = new TurnDetectionOptions();
          _reader.readMessage(
            _instance.turnDetection,
            TurnDetectionOptions.deserializeBinaryFromReader
          );
          break;
        case 7:
          _instance.transcribeNotFinalPeriodSeconds = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    StreamingSpeechRecognition.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: StreamingSpeechRecognition,
    _writer: BinaryWriter
  ) {
    if (
      _instance.transcribeNotFinal !== undefined &&
      _instance.transcribeNotFinal !== null
    ) {
      _writer.writeBool(1, _instance.transcribeNotFinal);
    }
    if (_instance.decodingMethod) {
      _writer.writeString(2, _instance.decodingMethod);
    }
    if (_instance.samplingRate) {
      _writer.writeInt64String(3, _instance.samplingRate);
    }
    if (_instance.minAudioChunkSize) {
      _writer.writeInt64String(4, _instance.minAudioChunkSize);
    }
    if (_instance.nextChunkTimeout) {
      _writer.writeFloat(5, _instance.nextChunkTimeout);
    }
    if (_instance.turnDetection) {
      _writer.writeMessage(
        6,
        _instance.turnDetection as any,
        TurnDetectionOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.transcribeNotFinalPeriodSeconds !== undefined &&
      _instance.transcribeNotFinalPeriodSeconds !== null
    ) {
      _writer.writeFloat(7, _instance.transcribeNotFinalPeriodSeconds);
    }
  }

  private _transcribeNotFinal: boolean;
  private _decodingMethod: string;
  private _samplingRate: string;
  private _minAudioChunkSize: string;
  private _nextChunkTimeout: number;
  private _turnDetection?: TurnDetectionOptions;
  private _transcribeNotFinalPeriodSeconds: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of StreamingSpeechRecognition to deeply clone from
   */
  constructor(_value?: RecursivePartial<StreamingSpeechRecognition.AsObject>) {
    _value = _value || {};
    this.transcribeNotFinal = _value.transcribeNotFinal;
    this.decodingMethod = _value.decodingMethod;
    this.samplingRate = _value.samplingRate;
    this.minAudioChunkSize = _value.minAudioChunkSize;
    this.nextChunkTimeout = _value.nextChunkTimeout;
    this.turnDetection = _value.turnDetection
      ? new TurnDetectionOptions(_value.turnDetection)
      : undefined;
    this.transcribeNotFinalPeriodSeconds =
      _value.transcribeNotFinalPeriodSeconds;
    StreamingSpeechRecognition.refineValues(this);
  }
  get transcribeNotFinal(): boolean {
    return this._transcribeNotFinal;
  }
  set transcribeNotFinal(value: boolean) {
    this._transcribeNotFinal = value;
  }
  get decodingMethod(): string {
    return this._decodingMethod;
  }
  set decodingMethod(value: string) {
    this._decodingMethod = value;
  }
  get samplingRate(): string {
    return this._samplingRate;
  }
  set samplingRate(value: string) {
    this._samplingRate = value;
  }
  get minAudioChunkSize(): string {
    return this._minAudioChunkSize;
  }
  set minAudioChunkSize(value: string) {
    this._minAudioChunkSize = value;
  }
  get nextChunkTimeout(): number {
    return this._nextChunkTimeout;
  }
  set nextChunkTimeout(value: number) {
    this._nextChunkTimeout = value;
  }
  get turnDetection(): TurnDetectionOptions | undefined {
    return this._turnDetection;
  }
  set turnDetection(value: TurnDetectionOptions | undefined) {
    this._turnDetection = value;
  }
  get transcribeNotFinalPeriodSeconds(): number {
    return this._transcribeNotFinalPeriodSeconds;
  }
  set transcribeNotFinalPeriodSeconds(value: number) {
    this._transcribeNotFinalPeriodSeconds = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    StreamingSpeechRecognition.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): StreamingSpeechRecognition.AsObject {
    return {
      transcribeNotFinal: this.transcribeNotFinal,
      decodingMethod: this.decodingMethod,
      samplingRate: this.samplingRate,
      minAudioChunkSize: this.minAudioChunkSize,
      nextChunkTimeout: this.nextChunkTimeout,
      turnDetection: this.turnDetection
        ? this.turnDetection.toObject()
        : undefined,
      transcribeNotFinalPeriodSeconds: this.transcribeNotFinalPeriodSeconds
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): StreamingSpeechRecognition.AsProtobufJSON {
    return {
      transcribeNotFinal: this.transcribeNotFinal,
      decodingMethod: this.decodingMethod,
      samplingRate: this.samplingRate,
      minAudioChunkSize: this.minAudioChunkSize,
      nextChunkTimeout: this.nextChunkTimeout,
      turnDetection: this.turnDetection
        ? this.turnDetection.toProtobufJSON(options)
        : null,
      transcribeNotFinalPeriodSeconds: this.transcribeNotFinalPeriodSeconds
    };
  }
}
export module StreamingSpeechRecognition {
  /**
   * Standard JavaScript object representation for StreamingSpeechRecognition
   */
  export interface AsObject {
    transcribeNotFinal: boolean;
    decodingMethod: string;
    samplingRate: string;
    minAudioChunkSize: string;
    nextChunkTimeout: number;
    turnDetection?: TurnDetectionOptions.AsObject;
    transcribeNotFinalPeriodSeconds: number;
  }

  /**
   * Protobuf JSON representation for StreamingSpeechRecognition
   */
  export interface AsProtobufJSON {
    transcribeNotFinal: boolean;
    decodingMethod: string;
    samplingRate: string;
    minAudioChunkSize: string;
    nextChunkTimeout: number;
    turnDetection: TurnDetectionOptions.AsProtobufJSON | null;
    transcribeNotFinalPeriodSeconds: number;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionOptions
 */
export class TurnDetectionOptions implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionOptions();
    TurnDetectionOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionOptions) {
    _instance.turnDetectionLlmOpenaiOptions =
      _instance.turnDetectionLlmOpenaiOptions || undefined;
    _instance.turnDetectionConversationContext =
      _instance.turnDetectionConversationContext || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readBool();
          break;
        case 2:
          _instance.fullUtteranceDeployment = _reader.readBool();
          break;
        case 3:
          _instance.turnDetectionSystemPrompt = _reader.readString();
          break;
        case 4:
          _instance.turnDetectionUserPrompt = _reader.readString();
          break;
        case 5:
          _instance.turnDetectionLlmOpenaiOptions = new OpenaiLlmOptions();
          _reader.readMessage(
            _instance.turnDetectionLlmOpenaiOptions,
            OpenaiLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.incompleteMaxSilenceSeconds = _reader.readFloat();
          break;
        case 7:
          _instance.turnDetectionConversationContext = new TurnDetectionConversationContext();
          _reader.readMessage(
            _instance.turnDetectionConversationContext,
            TurnDetectionConversationContext.deserializeBinaryFromReader
          );
          break;
        case 8:
          _instance.turnDetectionChatLlmOptions = new TurnDetectionChatLlmOptions();
          _reader.readMessage(
            _instance.turnDetectionChatLlmOptions,
            TurnDetectionChatLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 9:
          _instance.turnDetectionEndOfUtteranceLlmOptions = new TurnDetectionEndOfUtteranceLlmOptions();
          _reader.readMessage(
            _instance.turnDetectionEndOfUtteranceLlmOptions,
            TurnDetectionEndOfUtteranceLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 10:
          _instance.turnDetectionOndewoDeOptions = new TurnDetectionOndewoDeOptions();
          _reader.readMessage(
            _instance.turnDetectionOndewoDeOptions,
            TurnDetectionOndewoDeOptions.deserializeBinaryFromReader
          );
          break;
        case 11:
          _instance.turnDetectionOndewoDeFusionOptions = new TurnDetectionOndewoDeFusionOptions();
          _reader.readMessage(
            _instance.turnDetectionOndewoDeFusionOptions,
            TurnDetectionOndewoDeFusionOptions.deserializeBinaryFromReader
          );
          break;
        case 12:
          _instance.turnDetectionPipecatSmartTurnOptions = new TurnDetectionPipecatSmartTurnOptions();
          _reader.readMessage(
            _instance.turnDetectionPipecatSmartTurnOptions,
            TurnDetectionPipecatSmartTurnOptions.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.active !== undefined && _instance.active !== null) {
      _writer.writeBool(1, _instance.active);
    }
    if (
      _instance.fullUtteranceDeployment !== undefined &&
      _instance.fullUtteranceDeployment !== null
    ) {
      _writer.writeBool(2, _instance.fullUtteranceDeployment);
    }
    if (
      _instance.turnDetectionSystemPrompt !== undefined &&
      _instance.turnDetectionSystemPrompt !== null
    ) {
      _writer.writeString(3, _instance.turnDetectionSystemPrompt);
    }
    if (
      _instance.turnDetectionUserPrompt !== undefined &&
      _instance.turnDetectionUserPrompt !== null
    ) {
      _writer.writeString(4, _instance.turnDetectionUserPrompt);
    }
    if (_instance.turnDetectionLlmOpenaiOptions) {
      _writer.writeMessage(
        5,
        _instance.turnDetectionLlmOpenaiOptions as any,
        OpenaiLlmOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.incompleteMaxSilenceSeconds !== undefined &&
      _instance.incompleteMaxSilenceSeconds !== null
    ) {
      _writer.writeFloat(6, _instance.incompleteMaxSilenceSeconds);
    }
    if (_instance.turnDetectionConversationContext) {
      _writer.writeMessage(
        7,
        _instance.turnDetectionConversationContext as any,
        TurnDetectionConversationContext.serializeBinaryToWriter
      );
    }
    if (_instance.turnDetectionChatLlmOptions) {
      _writer.writeMessage(
        8,
        _instance.turnDetectionChatLlmOptions as any,
        TurnDetectionChatLlmOptions.serializeBinaryToWriter
      );
    }
    if (_instance.turnDetectionEndOfUtteranceLlmOptions) {
      _writer.writeMessage(
        9,
        _instance.turnDetectionEndOfUtteranceLlmOptions as any,
        TurnDetectionEndOfUtteranceLlmOptions.serializeBinaryToWriter
      );
    }
    if (_instance.turnDetectionOndewoDeOptions) {
      _writer.writeMessage(
        10,
        _instance.turnDetectionOndewoDeOptions as any,
        TurnDetectionOndewoDeOptions.serializeBinaryToWriter
      );
    }
    if (_instance.turnDetectionOndewoDeFusionOptions) {
      _writer.writeMessage(
        11,
        _instance.turnDetectionOndewoDeFusionOptions as any,
        TurnDetectionOndewoDeFusionOptions.serializeBinaryToWriter
      );
    }
    if (_instance.turnDetectionPipecatSmartTurnOptions) {
      _writer.writeMessage(
        12,
        _instance.turnDetectionPipecatSmartTurnOptions as any,
        TurnDetectionPipecatSmartTurnOptions.serializeBinaryToWriter
      );
    }
  }

  private _active: boolean;
  private _fullUtteranceDeployment: boolean;
  private _turnDetectionSystemPrompt: string;
  private _turnDetectionUserPrompt: string;
  private _turnDetectionLlmOpenaiOptions?: OpenaiLlmOptions;
  private _incompleteMaxSilenceSeconds: number;
  private _turnDetectionConversationContext?: TurnDetectionConversationContext;
  private _turnDetectionChatLlmOptions?: TurnDetectionChatLlmOptions;
  private _turnDetectionEndOfUtteranceLlmOptions?: TurnDetectionEndOfUtteranceLlmOptions;
  private _turnDetectionOndewoDeOptions?: TurnDetectionOndewoDeOptions;
  private _turnDetectionOndewoDeFusionOptions?: TurnDetectionOndewoDeFusionOptions;
  private _turnDetectionPipecatSmartTurnOptions?: TurnDetectionPipecatSmartTurnOptions;

  private _oneofTurnDetector: TurnDetectionOptions.OneofTurnDetectorCase =
    TurnDetectionOptions.OneofTurnDetectorCase.none;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionOptions to deeply clone from
   */
  constructor(_value?: RecursivePartial<TurnDetectionOptions.AsObject>) {
    _value = _value || {};
    this.active = _value.active;
    this.fullUtteranceDeployment = _value.fullUtteranceDeployment;
    this.turnDetectionSystemPrompt = _value.turnDetectionSystemPrompt;
    this.turnDetectionUserPrompt = _value.turnDetectionUserPrompt;
    this.turnDetectionLlmOpenaiOptions = _value.turnDetectionLlmOpenaiOptions
      ? new OpenaiLlmOptions(_value.turnDetectionLlmOpenaiOptions)
      : undefined;
    this.incompleteMaxSilenceSeconds = _value.incompleteMaxSilenceSeconds;
    this.turnDetectionConversationContext = _value.turnDetectionConversationContext
      ? new TurnDetectionConversationContext(
          _value.turnDetectionConversationContext
        )
      : undefined;
    this.turnDetectionChatLlmOptions = _value.turnDetectionChatLlmOptions
      ? new TurnDetectionChatLlmOptions(_value.turnDetectionChatLlmOptions)
      : undefined;
    this.turnDetectionEndOfUtteranceLlmOptions = _value.turnDetectionEndOfUtteranceLlmOptions
      ? new TurnDetectionEndOfUtteranceLlmOptions(
          _value.turnDetectionEndOfUtteranceLlmOptions
        )
      : undefined;
    this.turnDetectionOndewoDeOptions = _value.turnDetectionOndewoDeOptions
      ? new TurnDetectionOndewoDeOptions(_value.turnDetectionOndewoDeOptions)
      : undefined;
    this.turnDetectionOndewoDeFusionOptions = _value.turnDetectionOndewoDeFusionOptions
      ? new TurnDetectionOndewoDeFusionOptions(
          _value.turnDetectionOndewoDeFusionOptions
        )
      : undefined;
    this.turnDetectionPipecatSmartTurnOptions = _value.turnDetectionPipecatSmartTurnOptions
      ? new TurnDetectionPipecatSmartTurnOptions(
          _value.turnDetectionPipecatSmartTurnOptions
        )
      : undefined;
    TurnDetectionOptions.refineValues(this);
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get fullUtteranceDeployment(): boolean {
    return this._fullUtteranceDeployment;
  }
  set fullUtteranceDeployment(value: boolean) {
    this._fullUtteranceDeployment = value;
  }
  get turnDetectionSystemPrompt(): string {
    return this._turnDetectionSystemPrompt;
  }
  set turnDetectionSystemPrompt(value: string) {
    this._turnDetectionSystemPrompt = value;
  }
  get turnDetectionUserPrompt(): string {
    return this._turnDetectionUserPrompt;
  }
  set turnDetectionUserPrompt(value: string) {
    this._turnDetectionUserPrompt = value;
  }
  get turnDetectionLlmOpenaiOptions(): OpenaiLlmOptions | undefined {
    return this._turnDetectionLlmOpenaiOptions;
  }
  set turnDetectionLlmOpenaiOptions(value: OpenaiLlmOptions | undefined) {
    this._turnDetectionLlmOpenaiOptions = value;
  }
  get incompleteMaxSilenceSeconds(): number {
    return this._incompleteMaxSilenceSeconds;
  }
  set incompleteMaxSilenceSeconds(value: number) {
    this._incompleteMaxSilenceSeconds = value;
  }
  get turnDetectionConversationContext():
    | TurnDetectionConversationContext
    | undefined {
    return this._turnDetectionConversationContext;
  }
  set turnDetectionConversationContext(
    value: TurnDetectionConversationContext | undefined
  ) {
    this._turnDetectionConversationContext = value;
  }
  get turnDetectionChatLlmOptions(): TurnDetectionChatLlmOptions | undefined {
    return this._turnDetectionChatLlmOptions;
  }
  set turnDetectionChatLlmOptions(
    value: TurnDetectionChatLlmOptions | undefined
  ) {
    if (value !== undefined && value !== null) {
      this._turnDetectionEndOfUtteranceLlmOptions = this._turnDetectionOndewoDeOptions = this._turnDetectionOndewoDeFusionOptions = this._turnDetectionPipecatSmartTurnOptions = undefined;
      this._oneofTurnDetector =
        TurnDetectionOptions.OneofTurnDetectorCase.turnDetectionChatLlmOptions;
    }
    this._turnDetectionChatLlmOptions = value;
  }
  get turnDetectionEndOfUtteranceLlmOptions():
    | TurnDetectionEndOfUtteranceLlmOptions
    | undefined {
    return this._turnDetectionEndOfUtteranceLlmOptions;
  }
  set turnDetectionEndOfUtteranceLlmOptions(
    value: TurnDetectionEndOfUtteranceLlmOptions | undefined
  ) {
    if (value !== undefined && value !== null) {
      this._turnDetectionChatLlmOptions = this._turnDetectionOndewoDeOptions = this._turnDetectionOndewoDeFusionOptions = this._turnDetectionPipecatSmartTurnOptions = undefined;
      this._oneofTurnDetector =
        TurnDetectionOptions.OneofTurnDetectorCase.turnDetectionEndOfUtteranceLlmOptions;
    }
    this._turnDetectionEndOfUtteranceLlmOptions = value;
  }
  get turnDetectionOndewoDeOptions(): TurnDetectionOndewoDeOptions | undefined {
    return this._turnDetectionOndewoDeOptions;
  }
  set turnDetectionOndewoDeOptions(
    value: TurnDetectionOndewoDeOptions | undefined
  ) {
    if (value !== undefined && value !== null) {
      this._turnDetectionChatLlmOptions = this._turnDetectionEndOfUtteranceLlmOptions = this._turnDetectionOndewoDeFusionOptions = this._turnDetectionPipecatSmartTurnOptions = undefined;
      this._oneofTurnDetector =
        TurnDetectionOptions.OneofTurnDetectorCase.turnDetectionOndewoDeOptions;
    }
    this._turnDetectionOndewoDeOptions = value;
  }
  get turnDetectionOndewoDeFusionOptions():
    | TurnDetectionOndewoDeFusionOptions
    | undefined {
    return this._turnDetectionOndewoDeFusionOptions;
  }
  set turnDetectionOndewoDeFusionOptions(
    value: TurnDetectionOndewoDeFusionOptions | undefined
  ) {
    if (value !== undefined && value !== null) {
      this._turnDetectionChatLlmOptions = this._turnDetectionEndOfUtteranceLlmOptions = this._turnDetectionOndewoDeOptions = this._turnDetectionPipecatSmartTurnOptions = undefined;
      this._oneofTurnDetector =
        TurnDetectionOptions.OneofTurnDetectorCase.turnDetectionOndewoDeFusionOptions;
    }
    this._turnDetectionOndewoDeFusionOptions = value;
  }
  get turnDetectionPipecatSmartTurnOptions():
    | TurnDetectionPipecatSmartTurnOptions
    | undefined {
    return this._turnDetectionPipecatSmartTurnOptions;
  }
  set turnDetectionPipecatSmartTurnOptions(
    value: TurnDetectionPipecatSmartTurnOptions | undefined
  ) {
    if (value !== undefined && value !== null) {
      this._turnDetectionChatLlmOptions = this._turnDetectionEndOfUtteranceLlmOptions = this._turnDetectionOndewoDeOptions = this._turnDetectionOndewoDeFusionOptions = undefined;
      this._oneofTurnDetector =
        TurnDetectionOptions.OneofTurnDetectorCase.turnDetectionPipecatSmartTurnOptions;
    }
    this._turnDetectionPipecatSmartTurnOptions = value;
  }
  get oneofTurnDetector() {
    return this._oneofTurnDetector;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionOptions.AsObject {
    return {
      active: this.active,
      fullUtteranceDeployment: this.fullUtteranceDeployment,
      turnDetectionSystemPrompt: this.turnDetectionSystemPrompt,
      turnDetectionUserPrompt: this.turnDetectionUserPrompt,
      turnDetectionLlmOpenaiOptions: this.turnDetectionLlmOpenaiOptions
        ? this.turnDetectionLlmOpenaiOptions.toObject()
        : undefined,
      incompleteMaxSilenceSeconds: this.incompleteMaxSilenceSeconds,
      turnDetectionConversationContext: this.turnDetectionConversationContext
        ? this.turnDetectionConversationContext.toObject()
        : undefined,
      turnDetectionChatLlmOptions: this.turnDetectionChatLlmOptions
        ? this.turnDetectionChatLlmOptions.toObject()
        : undefined,
      turnDetectionEndOfUtteranceLlmOptions: this
        .turnDetectionEndOfUtteranceLlmOptions
        ? this.turnDetectionEndOfUtteranceLlmOptions.toObject()
        : undefined,
      turnDetectionOndewoDeOptions: this.turnDetectionOndewoDeOptions
        ? this.turnDetectionOndewoDeOptions.toObject()
        : undefined,
      turnDetectionOndewoDeFusionOptions: this
        .turnDetectionOndewoDeFusionOptions
        ? this.turnDetectionOndewoDeFusionOptions.toObject()
        : undefined,
      turnDetectionPipecatSmartTurnOptions: this
        .turnDetectionPipecatSmartTurnOptions
        ? this.turnDetectionPipecatSmartTurnOptions.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionOptions.AsProtobufJSON {
    return {
      active: this.active,
      fullUtteranceDeployment: this.fullUtteranceDeployment,
      turnDetectionSystemPrompt: this.turnDetectionSystemPrompt,
      turnDetectionUserPrompt: this.turnDetectionUserPrompt,
      turnDetectionLlmOpenaiOptions: this.turnDetectionLlmOpenaiOptions
        ? this.turnDetectionLlmOpenaiOptions.toProtobufJSON(options)
        : null,
      incompleteMaxSilenceSeconds: this.incompleteMaxSilenceSeconds,
      turnDetectionConversationContext: this.turnDetectionConversationContext
        ? this.turnDetectionConversationContext.toProtobufJSON(options)
        : null,
      turnDetectionChatLlmOptions: this.turnDetectionChatLlmOptions
        ? this.turnDetectionChatLlmOptions.toProtobufJSON(options)
        : null,
      turnDetectionEndOfUtteranceLlmOptions: this
        .turnDetectionEndOfUtteranceLlmOptions
        ? this.turnDetectionEndOfUtteranceLlmOptions.toProtobufJSON(options)
        : null,
      turnDetectionOndewoDeOptions: this.turnDetectionOndewoDeOptions
        ? this.turnDetectionOndewoDeOptions.toProtobufJSON(options)
        : null,
      turnDetectionOndewoDeFusionOptions: this
        .turnDetectionOndewoDeFusionOptions
        ? this.turnDetectionOndewoDeFusionOptions.toProtobufJSON(options)
        : null,
      turnDetectionPipecatSmartTurnOptions: this
        .turnDetectionPipecatSmartTurnOptions
        ? this.turnDetectionPipecatSmartTurnOptions.toProtobufJSON(options)
        : null
    };
  }
}
export module TurnDetectionOptions {
  /**
   * Standard JavaScript object representation for TurnDetectionOptions
   */
  export interface AsObject {
    active: boolean;
    fullUtteranceDeployment: boolean;
    turnDetectionSystemPrompt: string;
    turnDetectionUserPrompt: string;
    turnDetectionLlmOpenaiOptions?: OpenaiLlmOptions.AsObject;
    incompleteMaxSilenceSeconds: number;
    turnDetectionConversationContext?: TurnDetectionConversationContext.AsObject;
    turnDetectionChatLlmOptions?: TurnDetectionChatLlmOptions.AsObject;
    turnDetectionEndOfUtteranceLlmOptions?: TurnDetectionEndOfUtteranceLlmOptions.AsObject;
    turnDetectionOndewoDeOptions?: TurnDetectionOndewoDeOptions.AsObject;
    turnDetectionOndewoDeFusionOptions?: TurnDetectionOndewoDeFusionOptions.AsObject;
    turnDetectionPipecatSmartTurnOptions?: TurnDetectionPipecatSmartTurnOptions.AsObject;
  }

  /**
   * Protobuf JSON representation for TurnDetectionOptions
   */
  export interface AsProtobufJSON {
    active: boolean;
    fullUtteranceDeployment: boolean;
    turnDetectionSystemPrompt: string;
    turnDetectionUserPrompt: string;
    turnDetectionLlmOpenaiOptions: OpenaiLlmOptions.AsProtobufJSON | null;
    incompleteMaxSilenceSeconds: number;
    turnDetectionConversationContext: TurnDetectionConversationContext.AsProtobufJSON | null;
    turnDetectionChatLlmOptions: TurnDetectionChatLlmOptions.AsProtobufJSON | null;
    turnDetectionEndOfUtteranceLlmOptions: TurnDetectionEndOfUtteranceLlmOptions.AsProtobufJSON | null;
    turnDetectionOndewoDeOptions: TurnDetectionOndewoDeOptions.AsProtobufJSON | null;
    turnDetectionOndewoDeFusionOptions: TurnDetectionOndewoDeFusionOptions.AsProtobufJSON | null;
    turnDetectionPipecatSmartTurnOptions: TurnDetectionPipecatSmartTurnOptions.AsProtobufJSON | null;
  }
  export enum OneofTurnDetectorCase {
    none = 0,
    turnDetectionChatLlmOptions = 1,
    turnDetectionEndOfUtteranceLlmOptions = 2,
    turnDetectionOndewoDeOptions = 3,
    turnDetectionOndewoDeFusionOptions = 4,
    turnDetectionPipecatSmartTurnOptions = 5
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionChatLlmOptions
 */
export class TurnDetectionChatLlmOptions implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionChatLlmOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionChatLlmOptions();
    TurnDetectionChatLlmOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionChatLlmOptions) {
    _instance.openaiLlmOptions = _instance.openaiLlmOptions || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionChatLlmOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.openaiLlmOptions = new OpenaiLlmOptions();
          _reader.readMessage(
            _instance.openaiLlmOptions,
            OpenaiLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.systemPrompt = _reader.readString();
          break;
        case 3:
          _instance.userPrompt = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionChatLlmOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionChatLlmOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.openaiLlmOptions) {
      _writer.writeMessage(
        1,
        _instance.openaiLlmOptions as any,
        OpenaiLlmOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.systemPrompt !== undefined &&
      _instance.systemPrompt !== null
    ) {
      _writer.writeString(2, _instance.systemPrompt);
    }
    if (_instance.userPrompt !== undefined && _instance.userPrompt !== null) {
      _writer.writeString(3, _instance.userPrompt);
    }
  }

  private _openaiLlmOptions?: OpenaiLlmOptions;
  private _systemPrompt: string;
  private _userPrompt: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionChatLlmOptions to deeply clone from
   */
  constructor(_value?: RecursivePartial<TurnDetectionChatLlmOptions.AsObject>) {
    _value = _value || {};
    this.openaiLlmOptions = _value.openaiLlmOptions
      ? new OpenaiLlmOptions(_value.openaiLlmOptions)
      : undefined;
    this.systemPrompt = _value.systemPrompt;
    this.userPrompt = _value.userPrompt;
    TurnDetectionChatLlmOptions.refineValues(this);
  }
  get openaiLlmOptions(): OpenaiLlmOptions | undefined {
    return this._openaiLlmOptions;
  }
  set openaiLlmOptions(value: OpenaiLlmOptions | undefined) {
    this._openaiLlmOptions = value;
  }
  get systemPrompt(): string {
    return this._systemPrompt;
  }
  set systemPrompt(value: string) {
    this._systemPrompt = value;
  }
  get userPrompt(): string {
    return this._userPrompt;
  }
  set userPrompt(value: string) {
    this._userPrompt = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionChatLlmOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionChatLlmOptions.AsObject {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toObject()
        : undefined,
      systemPrompt: this.systemPrompt,
      userPrompt: this.userPrompt
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionChatLlmOptions.AsProtobufJSON {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toProtobufJSON(options)
        : null,
      systemPrompt: this.systemPrompt,
      userPrompt: this.userPrompt
    };
  }
}
export module TurnDetectionChatLlmOptions {
  /**
   * Standard JavaScript object representation for TurnDetectionChatLlmOptions
   */
  export interface AsObject {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    systemPrompt: string;
    userPrompt: string;
  }

  /**
   * Protobuf JSON representation for TurnDetectionChatLlmOptions
   */
  export interface AsProtobufJSON {
    openaiLlmOptions: OpenaiLlmOptions.AsProtobufJSON | null;
    systemPrompt: string;
    userPrompt: string;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions
 */
export class TurnDetectionEndOfUtteranceLlmOptions implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionEndOfUtteranceLlmOptions();
    TurnDetectionEndOfUtteranceLlmOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionEndOfUtteranceLlmOptions) {
    _instance.openaiLlmOptions = _instance.openaiLlmOptions || undefined;
    _instance.turnDetectionHoldBands =
      _instance.turnDetectionHoldBands || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionEndOfUtteranceLlmOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.openaiLlmOptions = new OpenaiLlmOptions();
          _reader.readMessage(
            _instance.openaiLlmOptions,
            OpenaiLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.endOfTurnProbabilityThreshold = _reader.readFloat();
          break;
        case 3:
          _instance.turnDetectionHoldBands = new TurnDetectionHoldBands();
          _reader.readMessage(
            _instance.turnDetectionHoldBands,
            TurnDetectionHoldBands.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.uncertainMinWords = _reader.readUint32();
          break;
        case 5:
          _instance.exactProbability = _reader.readBool();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionEndOfUtteranceLlmOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionEndOfUtteranceLlmOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.openaiLlmOptions) {
      _writer.writeMessage(
        1,
        _instance.openaiLlmOptions as any,
        OpenaiLlmOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.endOfTurnProbabilityThreshold !== undefined &&
      _instance.endOfTurnProbabilityThreshold !== null
    ) {
      _writer.writeFloat(2, _instance.endOfTurnProbabilityThreshold);
    }
    if (_instance.turnDetectionHoldBands) {
      _writer.writeMessage(
        3,
        _instance.turnDetectionHoldBands as any,
        TurnDetectionHoldBands.serializeBinaryToWriter
      );
    }
    if (
      _instance.uncertainMinWords !== undefined &&
      _instance.uncertainMinWords !== null
    ) {
      _writer.writeUint32(4, _instance.uncertainMinWords);
    }
    if (
      _instance.exactProbability !== undefined &&
      _instance.exactProbability !== null
    ) {
      _writer.writeBool(5, _instance.exactProbability);
    }
  }

  private _openaiLlmOptions?: OpenaiLlmOptions;
  private _endOfTurnProbabilityThreshold: number;
  private _turnDetectionHoldBands?: TurnDetectionHoldBands;
  private _uncertainMinWords: number;
  private _exactProbability: boolean;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionEndOfUtteranceLlmOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<TurnDetectionEndOfUtteranceLlmOptions.AsObject>
  ) {
    _value = _value || {};
    this.openaiLlmOptions = _value.openaiLlmOptions
      ? new OpenaiLlmOptions(_value.openaiLlmOptions)
      : undefined;
    this.endOfTurnProbabilityThreshold = _value.endOfTurnProbabilityThreshold;
    this.turnDetectionHoldBands = _value.turnDetectionHoldBands
      ? new TurnDetectionHoldBands(_value.turnDetectionHoldBands)
      : undefined;
    this.uncertainMinWords = _value.uncertainMinWords;
    this.exactProbability = _value.exactProbability;
    TurnDetectionEndOfUtteranceLlmOptions.refineValues(this);
  }
  get openaiLlmOptions(): OpenaiLlmOptions | undefined {
    return this._openaiLlmOptions;
  }
  set openaiLlmOptions(value: OpenaiLlmOptions | undefined) {
    this._openaiLlmOptions = value;
  }
  get endOfTurnProbabilityThreshold(): number {
    return this._endOfTurnProbabilityThreshold;
  }
  set endOfTurnProbabilityThreshold(value: number) {
    this._endOfTurnProbabilityThreshold = value;
  }
  get turnDetectionHoldBands(): TurnDetectionHoldBands | undefined {
    return this._turnDetectionHoldBands;
  }
  set turnDetectionHoldBands(value: TurnDetectionHoldBands | undefined) {
    this._turnDetectionHoldBands = value;
  }
  get uncertainMinWords(): number {
    return this._uncertainMinWords;
  }
  set uncertainMinWords(value: number) {
    this._uncertainMinWords = value;
  }
  get exactProbability(): boolean {
    return this._exactProbability;
  }
  set exactProbability(value: boolean) {
    this._exactProbability = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionEndOfUtteranceLlmOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionEndOfUtteranceLlmOptions.AsObject {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toObject()
        : undefined,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold,
      turnDetectionHoldBands: this.turnDetectionHoldBands
        ? this.turnDetectionHoldBands.toObject()
        : undefined,
      uncertainMinWords: this.uncertainMinWords,
      exactProbability: this.exactProbability
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionEndOfUtteranceLlmOptions.AsProtobufJSON {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toProtobufJSON(options)
        : null,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold,
      turnDetectionHoldBands: this.turnDetectionHoldBands
        ? this.turnDetectionHoldBands.toProtobufJSON(options)
        : null,
      uncertainMinWords: this.uncertainMinWords,
      exactProbability: this.exactProbability
    };
  }
}
export module TurnDetectionEndOfUtteranceLlmOptions {
  /**
   * Standard JavaScript object representation for TurnDetectionEndOfUtteranceLlmOptions
   */
  export interface AsObject {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    endOfTurnProbabilityThreshold: number;
    turnDetectionHoldBands?: TurnDetectionHoldBands.AsObject;
    uncertainMinWords: number;
    exactProbability: boolean;
  }

  /**
   * Protobuf JSON representation for TurnDetectionEndOfUtteranceLlmOptions
   */
  export interface AsProtobufJSON {
    openaiLlmOptions: OpenaiLlmOptions.AsProtobufJSON | null;
    endOfTurnProbabilityThreshold: number;
    turnDetectionHoldBands: TurnDetectionHoldBands.AsProtobufJSON | null;
    uncertainMinWords: number;
    exactProbability: boolean;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionOndewoDeOptions
 */
export class TurnDetectionOndewoDeOptions implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionOndewoDeOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionOndewoDeOptions();
    TurnDetectionOndewoDeOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionOndewoDeOptions) {
    _instance.openaiLlmOptions = _instance.openaiLlmOptions || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionOndewoDeOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.openaiLlmOptions = new OpenaiLlmOptions();
          _reader.readMessage(
            _instance.openaiLlmOptions,
            OpenaiLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.endOfTurnProbabilityThreshold = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionOndewoDeOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionOndewoDeOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.openaiLlmOptions) {
      _writer.writeMessage(
        1,
        _instance.openaiLlmOptions as any,
        OpenaiLlmOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.endOfTurnProbabilityThreshold !== undefined &&
      _instance.endOfTurnProbabilityThreshold !== null
    ) {
      _writer.writeFloat(2, _instance.endOfTurnProbabilityThreshold);
    }
  }

  private _openaiLlmOptions?: OpenaiLlmOptions;
  private _endOfTurnProbabilityThreshold: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionOndewoDeOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<TurnDetectionOndewoDeOptions.AsObject>
  ) {
    _value = _value || {};
    this.openaiLlmOptions = _value.openaiLlmOptions
      ? new OpenaiLlmOptions(_value.openaiLlmOptions)
      : undefined;
    this.endOfTurnProbabilityThreshold = _value.endOfTurnProbabilityThreshold;
    TurnDetectionOndewoDeOptions.refineValues(this);
  }
  get openaiLlmOptions(): OpenaiLlmOptions | undefined {
    return this._openaiLlmOptions;
  }
  set openaiLlmOptions(value: OpenaiLlmOptions | undefined) {
    this._openaiLlmOptions = value;
  }
  get endOfTurnProbabilityThreshold(): number {
    return this._endOfTurnProbabilityThreshold;
  }
  set endOfTurnProbabilityThreshold(value: number) {
    this._endOfTurnProbabilityThreshold = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionOndewoDeOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionOndewoDeOptions.AsObject {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toObject()
        : undefined,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionOndewoDeOptions.AsProtobufJSON {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toProtobufJSON(options)
        : null,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold
    };
  }
}
export module TurnDetectionOndewoDeOptions {
  /**
   * Standard JavaScript object representation for TurnDetectionOndewoDeOptions
   */
  export interface AsObject {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    endOfTurnProbabilityThreshold: number;
  }

  /**
   * Protobuf JSON representation for TurnDetectionOndewoDeOptions
   */
  export interface AsProtobufJSON {
    openaiLlmOptions: OpenaiLlmOptions.AsProtobufJSON | null;
    endOfTurnProbabilityThreshold: number;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionOndewoDeFusionOptions
 */
export class TurnDetectionOndewoDeFusionOptions implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionOndewoDeFusionOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionOndewoDeFusionOptions();
    TurnDetectionOndewoDeFusionOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionOndewoDeFusionOptions) {
    _instance.openaiLlmOptions = _instance.openaiLlmOptions || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionOndewoDeFusionOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.openaiLlmOptions = new OpenaiLlmOptions();
          _reader.readMessage(
            _instance.openaiLlmOptions,
            OpenaiLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.endOfTurnProbabilityThreshold = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionOndewoDeFusionOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionOndewoDeFusionOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.openaiLlmOptions) {
      _writer.writeMessage(
        1,
        _instance.openaiLlmOptions as any,
        OpenaiLlmOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.endOfTurnProbabilityThreshold !== undefined &&
      _instance.endOfTurnProbabilityThreshold !== null
    ) {
      _writer.writeFloat(2, _instance.endOfTurnProbabilityThreshold);
    }
  }

  private _openaiLlmOptions?: OpenaiLlmOptions;
  private _endOfTurnProbabilityThreshold: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionOndewoDeFusionOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<TurnDetectionOndewoDeFusionOptions.AsObject>
  ) {
    _value = _value || {};
    this.openaiLlmOptions = _value.openaiLlmOptions
      ? new OpenaiLlmOptions(_value.openaiLlmOptions)
      : undefined;
    this.endOfTurnProbabilityThreshold = _value.endOfTurnProbabilityThreshold;
    TurnDetectionOndewoDeFusionOptions.refineValues(this);
  }
  get openaiLlmOptions(): OpenaiLlmOptions | undefined {
    return this._openaiLlmOptions;
  }
  set openaiLlmOptions(value: OpenaiLlmOptions | undefined) {
    this._openaiLlmOptions = value;
  }
  get endOfTurnProbabilityThreshold(): number {
    return this._endOfTurnProbabilityThreshold;
  }
  set endOfTurnProbabilityThreshold(value: number) {
    this._endOfTurnProbabilityThreshold = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionOndewoDeFusionOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionOndewoDeFusionOptions.AsObject {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toObject()
        : undefined,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionOndewoDeFusionOptions.AsProtobufJSON {
    return {
      openaiLlmOptions: this.openaiLlmOptions
        ? this.openaiLlmOptions.toProtobufJSON(options)
        : null,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold
    };
  }
}
export module TurnDetectionOndewoDeFusionOptions {
  /**
   * Standard JavaScript object representation for TurnDetectionOndewoDeFusionOptions
   */
  export interface AsObject {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    endOfTurnProbabilityThreshold: number;
  }

  /**
   * Protobuf JSON representation for TurnDetectionOndewoDeFusionOptions
   */
  export interface AsProtobufJSON {
    openaiLlmOptions: OpenaiLlmOptions.AsProtobufJSON | null;
    endOfTurnProbabilityThreshold: number;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionPipecatSmartTurnOptions
 */
export class TurnDetectionPipecatSmartTurnOptions implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionPipecatSmartTurnOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionPipecatSmartTurnOptions();
    TurnDetectionPipecatSmartTurnOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionPipecatSmartTurnOptions) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionPipecatSmartTurnOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.modelName = _reader.readString();
          break;
        case 2:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 3:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        case 4:
          _instance.maxAudioSeconds = _reader.readFloat();
          break;
        case 5:
          _instance.timeoutSeconds = _reader.readFloat();
          break;
        case 6:
          _instance.endOfTurnProbabilityThreshold = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionPipecatSmartTurnOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionPipecatSmartTurnOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.modelName !== undefined && _instance.modelName !== null) {
      _writer.writeString(1, _instance.modelName);
    }
    if (
      _instance.tritonServerHost !== undefined &&
      _instance.tritonServerHost !== null
    ) {
      _writer.writeString(2, _instance.tritonServerHost);
    }
    if (
      _instance.tritonServerPort !== undefined &&
      _instance.tritonServerPort !== null
    ) {
      _writer.writeInt64String(3, _instance.tritonServerPort);
    }
    if (
      _instance.maxAudioSeconds !== undefined &&
      _instance.maxAudioSeconds !== null
    ) {
      _writer.writeFloat(4, _instance.maxAudioSeconds);
    }
    if (
      _instance.timeoutSeconds !== undefined &&
      _instance.timeoutSeconds !== null
    ) {
      _writer.writeFloat(5, _instance.timeoutSeconds);
    }
    if (
      _instance.endOfTurnProbabilityThreshold !== undefined &&
      _instance.endOfTurnProbabilityThreshold !== null
    ) {
      _writer.writeFloat(6, _instance.endOfTurnProbabilityThreshold);
    }
  }

  private _modelName: string;
  private _tritonServerHost: string;
  private _tritonServerPort: string;
  private _maxAudioSeconds: number;
  private _timeoutSeconds: number;
  private _endOfTurnProbabilityThreshold: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionPipecatSmartTurnOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<TurnDetectionPipecatSmartTurnOptions.AsObject>
  ) {
    _value = _value || {};
    this.modelName = _value.modelName;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    this.maxAudioSeconds = _value.maxAudioSeconds;
    this.timeoutSeconds = _value.timeoutSeconds;
    this.endOfTurnProbabilityThreshold = _value.endOfTurnProbabilityThreshold;
    TurnDetectionPipecatSmartTurnOptions.refineValues(this);
  }
  get modelName(): string {
    return this._modelName;
  }
  set modelName(value: string) {
    this._modelName = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }
  get maxAudioSeconds(): number {
    return this._maxAudioSeconds;
  }
  set maxAudioSeconds(value: number) {
    this._maxAudioSeconds = value;
  }
  get timeoutSeconds(): number {
    return this._timeoutSeconds;
  }
  set timeoutSeconds(value: number) {
    this._timeoutSeconds = value;
  }
  get endOfTurnProbabilityThreshold(): number {
    return this._endOfTurnProbabilityThreshold;
  }
  set endOfTurnProbabilityThreshold(value: number) {
    this._endOfTurnProbabilityThreshold = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionPipecatSmartTurnOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionPipecatSmartTurnOptions.AsObject {
    return {
      modelName: this.modelName,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort,
      maxAudioSeconds: this.maxAudioSeconds,
      timeoutSeconds: this.timeoutSeconds,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionPipecatSmartTurnOptions.AsProtobufJSON {
    return {
      modelName: this.modelName,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort,
      maxAudioSeconds: this.maxAudioSeconds,
      timeoutSeconds: this.timeoutSeconds,
      endOfTurnProbabilityThreshold: this.endOfTurnProbabilityThreshold
    };
  }
}
export module TurnDetectionPipecatSmartTurnOptions {
  /**
   * Standard JavaScript object representation for TurnDetectionPipecatSmartTurnOptions
   */
  export interface AsObject {
    modelName: string;
    tritonServerHost: string;
    tritonServerPort: string;
    maxAudioSeconds: number;
    timeoutSeconds: number;
    endOfTurnProbabilityThreshold: number;
  }

  /**
   * Protobuf JSON representation for TurnDetectionPipecatSmartTurnOptions
   */
  export interface AsProtobufJSON {
    modelName: string;
    tritonServerHost: string;
    tritonServerPort: string;
    maxAudioSeconds: number;
    timeoutSeconds: number;
    endOfTurnProbabilityThreshold: number;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionConversationContext
 */
export class TurnDetectionConversationContext implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionConversationContext';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionConversationContext();
    TurnDetectionConversationContext.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionConversationContext) {
    _instance.turnDetectionContextTurns =
      _instance.turnDetectionContextTurns || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionConversationContext,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          const messageInitializer1 = new TurnDetectionContextTurn();
          _reader.readMessage(
            messageInitializer1,
            TurnDetectionContextTurn.deserializeBinaryFromReader
          );
          (_instance.turnDetectionContextTurns =
            _instance.turnDetectionContextTurns || []).push(
            messageInitializer1
          );
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionConversationContext.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionConversationContext,
    _writer: BinaryWriter
  ) {
    if (
      _instance.turnDetectionContextTurns &&
      _instance.turnDetectionContextTurns.length
    ) {
      _writer.writeRepeatedMessage(
        1,
        _instance.turnDetectionContextTurns as any,
        TurnDetectionContextTurn.serializeBinaryToWriter
      );
    }
  }

  private _turnDetectionContextTurns?: TurnDetectionContextTurn[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionConversationContext to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<TurnDetectionConversationContext.AsObject>
  ) {
    _value = _value || {};
    this.turnDetectionContextTurns = (
      _value.turnDetectionContextTurns || []
    ).map(m => new TurnDetectionContextTurn(m));
    TurnDetectionConversationContext.refineValues(this);
  }
  get turnDetectionContextTurns(): TurnDetectionContextTurn[] | undefined {
    return this._turnDetectionContextTurns;
  }
  set turnDetectionContextTurns(value: TurnDetectionContextTurn[] | undefined) {
    this._turnDetectionContextTurns = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionConversationContext.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionConversationContext.AsObject {
    return {
      turnDetectionContextTurns: (this.turnDetectionContextTurns || []).map(m =>
        m.toObject()
      )
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionConversationContext.AsProtobufJSON {
    return {
      turnDetectionContextTurns: (this.turnDetectionContextTurns || []).map(m =>
        m.toProtobufJSON(options)
      )
    };
  }
}
export module TurnDetectionConversationContext {
  /**
   * Standard JavaScript object representation for TurnDetectionConversationContext
   */
  export interface AsObject {
    turnDetectionContextTurns?: TurnDetectionContextTurn.AsObject[];
  }

  /**
   * Protobuf JSON representation for TurnDetectionConversationContext
   */
  export interface AsProtobufJSON {
    turnDetectionContextTurns: TurnDetectionContextTurn.AsProtobufJSON[] | null;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionContextTurn
 */
export class TurnDetectionContextTurn implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionContextTurn';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionContextTurn();
    TurnDetectionContextTurn.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionContextTurn) {
    _instance.role = _instance.role || 0;
    _instance.text = _instance.text || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionContextTurn,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.role = _reader.readEnum();
          break;
        case 2:
          _instance.text = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionContextTurn.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionContextTurn,
    _writer: BinaryWriter
  ) {
    if (_instance.role) {
      _writer.writeEnum(1, _instance.role);
    }
    if (_instance.text) {
      _writer.writeString(2, _instance.text);
    }
  }

  private _role: TurnDetectionContextTurn.Role;
  private _text: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionContextTurn to deeply clone from
   */
  constructor(_value?: RecursivePartial<TurnDetectionContextTurn.AsObject>) {
    _value = _value || {};
    this.role = _value.role;
    this.text = _value.text;
    TurnDetectionContextTurn.refineValues(this);
  }
  get role(): TurnDetectionContextTurn.Role {
    return this._role;
  }
  set role(value: TurnDetectionContextTurn.Role) {
    this._role = value;
  }
  get text(): string {
    return this._text;
  }
  set text(value: string) {
    this._text = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionContextTurn.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionContextTurn.AsObject {
    return {
      role: this.role,
      text: this.text
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionContextTurn.AsProtobufJSON {
    return {
      role:
        TurnDetectionContextTurn.Role[
          this.role === null || this.role === undefined ? 0 : this.role
        ],
      text: this.text
    };
  }
}
export module TurnDetectionContextTurn {
  /**
   * Standard JavaScript object representation for TurnDetectionContextTurn
   */
  export interface AsObject {
    role: TurnDetectionContextTurn.Role;
    text: string;
  }

  /**
   * Protobuf JSON representation for TurnDetectionContextTurn
   */
  export interface AsProtobufJSON {
    role: string;
    text: string;
  }
  export enum Role {
    ROLE_UNSPECIFIED = 0,
    ROLE_USER = 1,
    ROLE_ASSISTANT = 2
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionHoldBands
 */
export class TurnDetectionHoldBands implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionHoldBands';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionHoldBands();
    TurnDetectionHoldBands.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionHoldBands) {
    _instance.turnDetectionHoldBands = _instance.turnDetectionHoldBands || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionHoldBands,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          const messageInitializer1 = new TurnDetectionHoldBand();
          _reader.readMessage(
            messageInitializer1,
            TurnDetectionHoldBand.deserializeBinaryFromReader
          );
          (_instance.turnDetectionHoldBands =
            _instance.turnDetectionHoldBands || []).push(messageInitializer1);
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionHoldBands.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionHoldBands,
    _writer: BinaryWriter
  ) {
    if (
      _instance.turnDetectionHoldBands &&
      _instance.turnDetectionHoldBands.length
    ) {
      _writer.writeRepeatedMessage(
        1,
        _instance.turnDetectionHoldBands as any,
        TurnDetectionHoldBand.serializeBinaryToWriter
      );
    }
  }

  private _turnDetectionHoldBands?: TurnDetectionHoldBand[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionHoldBands to deeply clone from
   */
  constructor(_value?: RecursivePartial<TurnDetectionHoldBands.AsObject>) {
    _value = _value || {};
    this.turnDetectionHoldBands = (_value.turnDetectionHoldBands || []).map(
      m => new TurnDetectionHoldBand(m)
    );
    TurnDetectionHoldBands.refineValues(this);
  }
  get turnDetectionHoldBands(): TurnDetectionHoldBand[] | undefined {
    return this._turnDetectionHoldBands;
  }
  set turnDetectionHoldBands(value: TurnDetectionHoldBand[] | undefined) {
    this._turnDetectionHoldBands = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionHoldBands.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionHoldBands.AsObject {
    return {
      turnDetectionHoldBands: (this.turnDetectionHoldBands || []).map(m =>
        m.toObject()
      )
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionHoldBands.AsProtobufJSON {
    return {
      turnDetectionHoldBands: (this.turnDetectionHoldBands || []).map(m =>
        m.toProtobufJSON(options)
      )
    };
  }
}
export module TurnDetectionHoldBands {
  /**
   * Standard JavaScript object representation for TurnDetectionHoldBands
   */
  export interface AsObject {
    turnDetectionHoldBands?: TurnDetectionHoldBand.AsObject[];
  }

  /**
   * Protobuf JSON representation for TurnDetectionHoldBands
   */
  export interface AsProtobufJSON {
    turnDetectionHoldBands: TurnDetectionHoldBand.AsProtobufJSON[] | null;
  }
}

/**
 * Message implementation for ondewo.s2t.TurnDetectionHoldBand
 */
export class TurnDetectionHoldBand implements GrpcMessage {
  static id = 'ondewo.s2t.TurnDetectionHoldBand';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TurnDetectionHoldBand();
    TurnDetectionHoldBand.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TurnDetectionHoldBand) {
    _instance.upperProbability = _instance.upperProbability || 0;
    _instance.maxSilenceSeconds = _instance.maxSilenceSeconds || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TurnDetectionHoldBand,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.upperProbability = _reader.readFloat();
          break;
        case 2:
          _instance.maxSilenceSeconds = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    TurnDetectionHoldBand.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TurnDetectionHoldBand,
    _writer: BinaryWriter
  ) {
    if (_instance.upperProbability) {
      _writer.writeFloat(1, _instance.upperProbability);
    }
    if (_instance.maxSilenceSeconds) {
      _writer.writeFloat(2, _instance.maxSilenceSeconds);
    }
  }

  private _upperProbability: number;
  private _maxSilenceSeconds: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TurnDetectionHoldBand to deeply clone from
   */
  constructor(_value?: RecursivePartial<TurnDetectionHoldBand.AsObject>) {
    _value = _value || {};
    this.upperProbability = _value.upperProbability;
    this.maxSilenceSeconds = _value.maxSilenceSeconds;
    TurnDetectionHoldBand.refineValues(this);
  }
  get upperProbability(): number {
    return this._upperProbability;
  }
  set upperProbability(value: number) {
    this._upperProbability = value;
  }
  get maxSilenceSeconds(): number {
    return this._maxSilenceSeconds;
  }
  set maxSilenceSeconds(value: number) {
    this._maxSilenceSeconds = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TurnDetectionHoldBand.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TurnDetectionHoldBand.AsObject {
    return {
      upperProbability: this.upperProbability,
      maxSilenceSeconds: this.maxSilenceSeconds
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TurnDetectionHoldBand.AsProtobufJSON {
    return {
      upperProbability: this.upperProbability,
      maxSilenceSeconds: this.maxSilenceSeconds
    };
  }
}
export module TurnDetectionHoldBand {
  /**
   * Standard JavaScript object representation for TurnDetectionHoldBand
   */
  export interface AsObject {
    upperProbability: number;
    maxSilenceSeconds: number;
  }

  /**
   * Protobuf JSON representation for TurnDetectionHoldBand
   */
  export interface AsProtobufJSON {
    upperProbability: number;
    maxSilenceSeconds: number;
  }
}

/**
 * Message implementation for ondewo.s2t.OpenaiLlmOptions
 */
export class OpenaiLlmOptions implements GrpcMessage {
  static id = 'ondewo.s2t.OpenaiLlmOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new OpenaiLlmOptions();
    OpenaiLlmOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: OpenaiLlmOptions) {
    _instance.defaultHeaders = _instance.defaultHeaders || {};
    _instance.defaultQuery = _instance.defaultQuery || undefined;
    _instance.model = _instance.model || '';
    _instance.logitBias = _instance.logitBias || {};
    _instance.metadata = _instance.metadata || undefined;
    _instance.stop = _instance.stop || [];
    _instance.extraHeaders = _instance.extraHeaders || undefined;
    _instance.extraQuery = _instance.extraQuery || undefined;
    _instance.extraBody = _instance.extraBody || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: OpenaiLlmOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.apiKey = _reader.readString();
          break;
        case 2:
          _instance.organization = _reader.readString();
          break;
        case 3:
          _instance.project = _reader.readString();
          break;
        case 4:
          _instance.webhookSecret = _reader.readString();
          break;
        case 5:
          _instance.baseUrl = _reader.readString();
          break;
        case 6:
          _instance.websocketBaseUrl = _reader.readString();
          break;
        case 7:
          _instance.timeout = _reader.readFloat();
          break;
        case 8:
          _instance.maxRetries = _reader.readInt32();
          break;
        case 9:
          const msg_9 = {} as any;
          _reader.readMessage(
            msg_9,
            OpenaiLlmOptions.DefaultHeadersEntry.deserializeBinaryFromReader
          );
          _instance.defaultHeaders = _instance.defaultHeaders || {};
          _instance.defaultHeaders[msg_9.key] = msg_9.value;
          break;
        case 10:
          _instance.defaultQuery = new googleProtobuf001.Struct();
          _reader.readMessage(
            _instance.defaultQuery,
            googleProtobuf001.Struct.deserializeBinaryFromReader
          );
          break;
        case 11:
          _instance.strictResponseValidation = _reader.readBool();
          break;
        case 12:
          _instance.model = _reader.readString();
          break;
        case 13:
          _instance.frequencyPenalty = _reader.readFloat();
          break;
        case 14:
          const msg_14 = {} as any;
          _reader.readMessage(
            msg_14,
            OpenaiLlmOptions.LogitBiasEntry.deserializeBinaryFromReader
          );
          _instance.logitBias = _instance.logitBias || {};
          _instance.logitBias[msg_14.key] = msg_14.value;
          break;
        case 15:
          _instance.logprobs = _reader.readBool();
          break;
        case 16:
          _instance.maxCompletionTokens = _reader.readInt32();
          break;
        case 17:
          _instance.maxTokens = _reader.readInt32();
          break;
        case 18:
          _instance.metadata = new googleProtobuf001.Struct();
          _reader.readMessage(
            _instance.metadata,
            googleProtobuf001.Struct.deserializeBinaryFromReader
          );
          break;
        case 19:
          _instance.n = _reader.readInt32();
          break;
        case 20:
          _instance.presencePenalty = _reader.readFloat();
          break;
        case 21:
          _instance.promptCacheKey = _reader.readString();
          break;
        case 22:
          _instance.reasoningEffort = _reader.readEnum();
          break;
        case 23:
          _instance.seed = _reader.readInt64String();
          break;
        case 24:
          _instance.serviceTier = _reader.readEnum();
          break;
        case 25:
          (_instance.stop = _instance.stop || []).push(_reader.readString());
          break;
        case 26:
          _instance.store = _reader.readBool();
          break;
        case 27:
          _instance.temperature = _reader.readFloat();
          break;
        case 28:
          _instance.topLogprobs = _reader.readInt32();
          break;
        case 29:
          _instance.topP = _reader.readFloat();
          break;
        case 30:
          _instance.user = _reader.readString();
          break;
        case 31:
          _instance.verbosity = _reader.readEnum();
          break;
        case 32:
          _instance.extraHeaders = new googleProtobuf001.Struct();
          _reader.readMessage(
            _instance.extraHeaders,
            googleProtobuf001.Struct.deserializeBinaryFromReader
          );
          break;
        case 33:
          _instance.extraQuery = new googleProtobuf001.Struct();
          _reader.readMessage(
            _instance.extraQuery,
            googleProtobuf001.Struct.deserializeBinaryFromReader
          );
          break;
        case 34:
          _instance.extraBody = new googleProtobuf001.Struct();
          _reader.readMessage(
            _instance.extraBody,
            googleProtobuf001.Struct.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    OpenaiLlmOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: OpenaiLlmOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.apiKey !== undefined && _instance.apiKey !== null) {
      _writer.writeString(1, _instance.apiKey);
    }
    if (
      _instance.organization !== undefined &&
      _instance.organization !== null
    ) {
      _writer.writeString(2, _instance.organization);
    }
    if (_instance.project !== undefined && _instance.project !== null) {
      _writer.writeString(3, _instance.project);
    }
    if (
      _instance.webhookSecret !== undefined &&
      _instance.webhookSecret !== null
    ) {
      _writer.writeString(4, _instance.webhookSecret);
    }
    if (_instance.baseUrl !== undefined && _instance.baseUrl !== null) {
      _writer.writeString(5, _instance.baseUrl);
    }
    if (
      _instance.websocketBaseUrl !== undefined &&
      _instance.websocketBaseUrl !== null
    ) {
      _writer.writeString(6, _instance.websocketBaseUrl);
    }
    if (_instance.timeout !== undefined && _instance.timeout !== null) {
      _writer.writeFloat(7, _instance.timeout);
    }
    if (_instance.maxRetries !== undefined && _instance.maxRetries !== null) {
      _writer.writeInt32(8, _instance.maxRetries);
    }
    if (!!_instance.defaultHeaders) {
      const keys_9 = Object.keys(_instance.defaultHeaders as any);

      if (keys_9.length) {
        const repeated_9 = keys_9
          .map(key => ({
            key: key,
            value: (_instance.defaultHeaders as any)[key]
          }))
          .reduce((r, v) => [...r, v], [] as any[]);

        _writer.writeRepeatedMessage(
          9,
          repeated_9,
          OpenaiLlmOptions.DefaultHeadersEntry.serializeBinaryToWriter
        );
      }
    }
    if (_instance.defaultQuery) {
      _writer.writeMessage(
        10,
        _instance.defaultQuery as any,
        googleProtobuf001.Struct.serializeBinaryToWriter
      );
    }
    if (
      _instance.strictResponseValidation !== undefined &&
      _instance.strictResponseValidation !== null
    ) {
      _writer.writeBool(11, _instance.strictResponseValidation);
    }
    if (_instance.model) {
      _writer.writeString(12, _instance.model);
    }
    if (
      _instance.frequencyPenalty !== undefined &&
      _instance.frequencyPenalty !== null
    ) {
      _writer.writeFloat(13, _instance.frequencyPenalty);
    }
    if (!!_instance.logitBias) {
      const keys_14 = Object.keys(_instance.logitBias as any);

      if (keys_14.length) {
        const repeated_14 = keys_14
          .map(key => ({ key: key, value: (_instance.logitBias as any)[key] }))
          .reduce((r, v) => [...r, v], [] as any[]);

        _writer.writeRepeatedMessage(
          14,
          repeated_14,
          OpenaiLlmOptions.LogitBiasEntry.serializeBinaryToWriter
        );
      }
    }
    if (_instance.logprobs !== undefined && _instance.logprobs !== null) {
      _writer.writeBool(15, _instance.logprobs);
    }
    if (
      _instance.maxCompletionTokens !== undefined &&
      _instance.maxCompletionTokens !== null
    ) {
      _writer.writeInt32(16, _instance.maxCompletionTokens);
    }
    if (_instance.maxTokens !== undefined && _instance.maxTokens !== null) {
      _writer.writeInt32(17, _instance.maxTokens);
    }
    if (_instance.metadata) {
      _writer.writeMessage(
        18,
        _instance.metadata as any,
        googleProtobuf001.Struct.serializeBinaryToWriter
      );
    }
    if (_instance.n !== undefined && _instance.n !== null) {
      _writer.writeInt32(19, _instance.n);
    }
    if (
      _instance.presencePenalty !== undefined &&
      _instance.presencePenalty !== null
    ) {
      _writer.writeFloat(20, _instance.presencePenalty);
    }
    if (
      _instance.promptCacheKey !== undefined &&
      _instance.promptCacheKey !== null
    ) {
      _writer.writeString(21, _instance.promptCacheKey);
    }
    if (
      _instance.reasoningEffort !== undefined &&
      _instance.reasoningEffort !== null
    ) {
      _writer.writeEnum(22, _instance.reasoningEffort);
    }
    if (_instance.seed !== undefined && _instance.seed !== null) {
      _writer.writeInt64String(23, _instance.seed);
    }
    if (_instance.serviceTier !== undefined && _instance.serviceTier !== null) {
      _writer.writeEnum(24, _instance.serviceTier);
    }
    if (_instance.stop && _instance.stop.length) {
      _writer.writeRepeatedString(25, _instance.stop);
    }
    if (_instance.store !== undefined && _instance.store !== null) {
      _writer.writeBool(26, _instance.store);
    }
    if (_instance.temperature !== undefined && _instance.temperature !== null) {
      _writer.writeFloat(27, _instance.temperature);
    }
    if (_instance.topLogprobs !== undefined && _instance.topLogprobs !== null) {
      _writer.writeInt32(28, _instance.topLogprobs);
    }
    if (_instance.topP !== undefined && _instance.topP !== null) {
      _writer.writeFloat(29, _instance.topP);
    }
    if (_instance.user !== undefined && _instance.user !== null) {
      _writer.writeString(30, _instance.user);
    }
    if (_instance.verbosity !== undefined && _instance.verbosity !== null) {
      _writer.writeEnum(31, _instance.verbosity);
    }
    if (_instance.extraHeaders) {
      _writer.writeMessage(
        32,
        _instance.extraHeaders as any,
        googleProtobuf001.Struct.serializeBinaryToWriter
      );
    }
    if (_instance.extraQuery) {
      _writer.writeMessage(
        33,
        _instance.extraQuery as any,
        googleProtobuf001.Struct.serializeBinaryToWriter
      );
    }
    if (_instance.extraBody) {
      _writer.writeMessage(
        34,
        _instance.extraBody as any,
        googleProtobuf001.Struct.serializeBinaryToWriter
      );
    }
  }

  private _apiKey: string;
  private _organization: string;
  private _project: string;
  private _webhookSecret: string;
  private _baseUrl: string;
  private _websocketBaseUrl: string;
  private _timeout: number;
  private _maxRetries: number;
  private _defaultHeaders: { [prop: string]: string };
  private _defaultQuery?: googleProtobuf001.Struct;
  private _strictResponseValidation: boolean;
  private _model: string;
  private _frequencyPenalty: number;
  private _logitBias: { [prop: string]: number };
  private _logprobs: boolean;
  private _maxCompletionTokens: number;
  private _maxTokens: number;
  private _metadata?: googleProtobuf001.Struct;
  private _n: number;
  private _presencePenalty: number;
  private _promptCacheKey: string;
  private _reasoningEffort: ReasoningEffort;
  private _seed: string;
  private _serviceTier: ServiceTier;
  private _stop: string[];
  private _store: boolean;
  private _temperature: number;
  private _topLogprobs: number;
  private _topP: number;
  private _user: string;
  private _verbosity: Verbosity;
  private _extraHeaders?: googleProtobuf001.Struct;
  private _extraQuery?: googleProtobuf001.Struct;
  private _extraBody?: googleProtobuf001.Struct;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of OpenaiLlmOptions to deeply clone from
   */
  constructor(_value?: RecursivePartial<OpenaiLlmOptions.AsObject>) {
    _value = _value || {};
    this.apiKey = _value.apiKey;
    this.organization = _value.organization;
    this.project = _value.project;
    this.webhookSecret = _value.webhookSecret;
    this.baseUrl = _value.baseUrl;
    this.websocketBaseUrl = _value.websocketBaseUrl;
    this.timeout = _value.timeout;
    this.maxRetries = _value.maxRetries;
    (this.defaultHeaders = _value!.defaultHeaders
      ? Object.keys(_value!.defaultHeaders).reduce(
          (r, k) => ({ ...r, [k]: _value!.defaultHeaders![k] }),
          {}
        )
      : {}),
      (this.defaultQuery = _value.defaultQuery
        ? new googleProtobuf001.Struct(_value.defaultQuery)
        : undefined);
    this.strictResponseValidation = _value.strictResponseValidation;
    this.model = _value.model;
    this.frequencyPenalty = _value.frequencyPenalty;
    (this.logitBias = _value!.logitBias
      ? Object.keys(_value!.logitBias).reduce(
          (r, k) => ({ ...r, [k]: _value!.logitBias![k] }),
          {}
        )
      : {}),
      (this.logprobs = _value.logprobs);
    this.maxCompletionTokens = _value.maxCompletionTokens;
    this.maxTokens = _value.maxTokens;
    this.metadata = _value.metadata
      ? new googleProtobuf001.Struct(_value.metadata)
      : undefined;
    this.n = _value.n;
    this.presencePenalty = _value.presencePenalty;
    this.promptCacheKey = _value.promptCacheKey;
    this.reasoningEffort = _value.reasoningEffort;
    this.seed = _value.seed;
    this.serviceTier = _value.serviceTier;
    this.stop = (_value.stop || []).slice();
    this.store = _value.store;
    this.temperature = _value.temperature;
    this.topLogprobs = _value.topLogprobs;
    this.topP = _value.topP;
    this.user = _value.user;
    this.verbosity = _value.verbosity;
    this.extraHeaders = _value.extraHeaders
      ? new googleProtobuf001.Struct(_value.extraHeaders)
      : undefined;
    this.extraQuery = _value.extraQuery
      ? new googleProtobuf001.Struct(_value.extraQuery)
      : undefined;
    this.extraBody = _value.extraBody
      ? new googleProtobuf001.Struct(_value.extraBody)
      : undefined;
    OpenaiLlmOptions.refineValues(this);
  }
  get apiKey(): string {
    return this._apiKey;
  }
  set apiKey(value: string) {
    this._apiKey = value;
  }
  get organization(): string {
    return this._organization;
  }
  set organization(value: string) {
    this._organization = value;
  }
  get project(): string {
    return this._project;
  }
  set project(value: string) {
    this._project = value;
  }
  get webhookSecret(): string {
    return this._webhookSecret;
  }
  set webhookSecret(value: string) {
    this._webhookSecret = value;
  }
  get baseUrl(): string {
    return this._baseUrl;
  }
  set baseUrl(value: string) {
    this._baseUrl = value;
  }
  get websocketBaseUrl(): string {
    return this._websocketBaseUrl;
  }
  set websocketBaseUrl(value: string) {
    this._websocketBaseUrl = value;
  }
  get timeout(): number {
    return this._timeout;
  }
  set timeout(value: number) {
    this._timeout = value;
  }
  get maxRetries(): number {
    return this._maxRetries;
  }
  set maxRetries(value: number) {
    this._maxRetries = value;
  }
  get defaultHeaders(): { [prop: string]: string } {
    return this._defaultHeaders;
  }
  set defaultHeaders(value: { [prop: string]: string }) {
    this._defaultHeaders = value;
  }
  get defaultQuery(): googleProtobuf001.Struct | undefined {
    return this._defaultQuery;
  }
  set defaultQuery(value: googleProtobuf001.Struct | undefined) {
    this._defaultQuery = value;
  }
  get strictResponseValidation(): boolean {
    return this._strictResponseValidation;
  }
  set strictResponseValidation(value: boolean) {
    this._strictResponseValidation = value;
  }
  get model(): string {
    return this._model;
  }
  set model(value: string) {
    this._model = value;
  }
  get frequencyPenalty(): number {
    return this._frequencyPenalty;
  }
  set frequencyPenalty(value: number) {
    this._frequencyPenalty = value;
  }
  get logitBias(): { [prop: string]: number } {
    return this._logitBias;
  }
  set logitBias(value: { [prop: string]: number }) {
    this._logitBias = value;
  }
  get logprobs(): boolean {
    return this._logprobs;
  }
  set logprobs(value: boolean) {
    this._logprobs = value;
  }
  get maxCompletionTokens(): number {
    return this._maxCompletionTokens;
  }
  set maxCompletionTokens(value: number) {
    this._maxCompletionTokens = value;
  }
  get maxTokens(): number {
    return this._maxTokens;
  }
  set maxTokens(value: number) {
    this._maxTokens = value;
  }
  get metadata(): googleProtobuf001.Struct | undefined {
    return this._metadata;
  }
  set metadata(value: googleProtobuf001.Struct | undefined) {
    this._metadata = value;
  }
  get n(): number {
    return this._n;
  }
  set n(value: number) {
    this._n = value;
  }
  get presencePenalty(): number {
    return this._presencePenalty;
  }
  set presencePenalty(value: number) {
    this._presencePenalty = value;
  }
  get promptCacheKey(): string {
    return this._promptCacheKey;
  }
  set promptCacheKey(value: string) {
    this._promptCacheKey = value;
  }
  get reasoningEffort(): ReasoningEffort {
    return this._reasoningEffort;
  }
  set reasoningEffort(value: ReasoningEffort) {
    this._reasoningEffort = value;
  }
  get seed(): string {
    return this._seed;
  }
  set seed(value: string) {
    this._seed = value;
  }
  get serviceTier(): ServiceTier {
    return this._serviceTier;
  }
  set serviceTier(value: ServiceTier) {
    this._serviceTier = value;
  }
  get stop(): string[] {
    return this._stop;
  }
  set stop(value: string[]) {
    this._stop = value;
  }
  get store(): boolean {
    return this._store;
  }
  set store(value: boolean) {
    this._store = value;
  }
  get temperature(): number {
    return this._temperature;
  }
  set temperature(value: number) {
    this._temperature = value;
  }
  get topLogprobs(): number {
    return this._topLogprobs;
  }
  set topLogprobs(value: number) {
    this._topLogprobs = value;
  }
  get topP(): number {
    return this._topP;
  }
  set topP(value: number) {
    this._topP = value;
  }
  get user(): string {
    return this._user;
  }
  set user(value: string) {
    this._user = value;
  }
  get verbosity(): Verbosity {
    return this._verbosity;
  }
  set verbosity(value: Verbosity) {
    this._verbosity = value;
  }
  get extraHeaders(): googleProtobuf001.Struct | undefined {
    return this._extraHeaders;
  }
  set extraHeaders(value: googleProtobuf001.Struct | undefined) {
    this._extraHeaders = value;
  }
  get extraQuery(): googleProtobuf001.Struct | undefined {
    return this._extraQuery;
  }
  set extraQuery(value: googleProtobuf001.Struct | undefined) {
    this._extraQuery = value;
  }
  get extraBody(): googleProtobuf001.Struct | undefined {
    return this._extraBody;
  }
  set extraBody(value: googleProtobuf001.Struct | undefined) {
    this._extraBody = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    OpenaiLlmOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): OpenaiLlmOptions.AsObject {
    return {
      apiKey: this.apiKey,
      organization: this.organization,
      project: this.project,
      webhookSecret: this.webhookSecret,
      baseUrl: this.baseUrl,
      websocketBaseUrl: this.websocketBaseUrl,
      timeout: this.timeout,
      maxRetries: this.maxRetries,
      defaultHeaders: this.defaultHeaders
        ? Object.keys(this.defaultHeaders).reduce(
            (r, k) => ({ ...r, [k]: this.defaultHeaders![k] }),
            {}
          )
        : {},
      defaultQuery: this.defaultQuery
        ? this.defaultQuery.toObject()
        : undefined,
      strictResponseValidation: this.strictResponseValidation,
      model: this.model,
      frequencyPenalty: this.frequencyPenalty,
      logitBias: this.logitBias
        ? Object.keys(this.logitBias).reduce(
            (r, k) => ({ ...r, [k]: this.logitBias![k] }),
            {}
          )
        : {},
      logprobs: this.logprobs,
      maxCompletionTokens: this.maxCompletionTokens,
      maxTokens: this.maxTokens,
      metadata: this.metadata ? this.metadata.toObject() : undefined,
      n: this.n,
      presencePenalty: this.presencePenalty,
      promptCacheKey: this.promptCacheKey,
      reasoningEffort: this.reasoningEffort,
      seed: this.seed,
      serviceTier: this.serviceTier,
      stop: (this.stop || []).slice(),
      store: this.store,
      temperature: this.temperature,
      topLogprobs: this.topLogprobs,
      topP: this.topP,
      user: this.user,
      verbosity: this.verbosity,
      extraHeaders: this.extraHeaders
        ? this.extraHeaders.toObject()
        : undefined,
      extraQuery: this.extraQuery ? this.extraQuery.toObject() : undefined,
      extraBody: this.extraBody ? this.extraBody.toObject() : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): OpenaiLlmOptions.AsProtobufJSON {
    return {
      apiKey: this.apiKey,
      organization: this.organization,
      project: this.project,
      webhookSecret: this.webhookSecret,
      baseUrl: this.baseUrl,
      websocketBaseUrl: this.websocketBaseUrl,
      timeout: this.timeout,
      maxRetries: this.maxRetries,
      defaultHeaders: this.defaultHeaders
        ? Object.keys(this.defaultHeaders).reduce(
            (r, k) => ({ ...r, [k]: this.defaultHeaders![k] }),
            {}
          )
        : {},
      defaultQuery: this.defaultQuery
        ? this.defaultQuery.toProtobufJSON(options)
        : null,
      strictResponseValidation: this.strictResponseValidation,
      model: this.model,
      frequencyPenalty: this.frequencyPenalty,
      logitBias: this.logitBias
        ? Object.keys(this.logitBias).reduce(
            (r, k) => ({ ...r, [k]: this.logitBias![k] }),
            {}
          )
        : {},
      logprobs: this.logprobs,
      maxCompletionTokens: this.maxCompletionTokens,
      maxTokens: this.maxTokens,
      metadata: this.metadata ? this.metadata.toProtobufJSON(options) : null,
      n: this.n,
      presencePenalty: this.presencePenalty,
      promptCacheKey: this.promptCacheKey,
      reasoningEffort:
        ReasoningEffort[
          this.reasoningEffort === null || this.reasoningEffort === undefined
            ? 0
            : this.reasoningEffort
        ],
      seed: this.seed,
      serviceTier:
        ServiceTier[
          this.serviceTier === null || this.serviceTier === undefined
            ? 0
            : this.serviceTier
        ],
      stop: (this.stop || []).slice(),
      store: this.store,
      temperature: this.temperature,
      topLogprobs: this.topLogprobs,
      topP: this.topP,
      user: this.user,
      verbosity:
        Verbosity[
          this.verbosity === null || this.verbosity === undefined
            ? 0
            : this.verbosity
        ],
      extraHeaders: this.extraHeaders
        ? this.extraHeaders.toProtobufJSON(options)
        : null,
      extraQuery: this.extraQuery
        ? this.extraQuery.toProtobufJSON(options)
        : null,
      extraBody: this.extraBody ? this.extraBody.toProtobufJSON(options) : null
    };
  }
}
export module OpenaiLlmOptions {
  /**
   * Standard JavaScript object representation for OpenaiLlmOptions
   */
  export interface AsObject {
    apiKey: string;
    organization: string;
    project: string;
    webhookSecret: string;
    baseUrl: string;
    websocketBaseUrl: string;
    timeout: number;
    maxRetries: number;
    defaultHeaders: { [prop: string]: string };
    defaultQuery?: googleProtobuf001.Struct.AsObject;
    strictResponseValidation: boolean;
    model: string;
    frequencyPenalty: number;
    logitBias: { [prop: string]: number };
    logprobs: boolean;
    maxCompletionTokens: number;
    maxTokens: number;
    metadata?: googleProtobuf001.Struct.AsObject;
    n: number;
    presencePenalty: number;
    promptCacheKey: string;
    reasoningEffort: ReasoningEffort;
    seed: string;
    serviceTier: ServiceTier;
    stop: string[];
    store: boolean;
    temperature: number;
    topLogprobs: number;
    topP: number;
    user: string;
    verbosity: Verbosity;
    extraHeaders?: googleProtobuf001.Struct.AsObject;
    extraQuery?: googleProtobuf001.Struct.AsObject;
    extraBody?: googleProtobuf001.Struct.AsObject;
  }

  /**
   * Protobuf JSON representation for OpenaiLlmOptions
   */
  export interface AsProtobufJSON {
    apiKey: string;
    organization: string;
    project: string;
    webhookSecret: string;
    baseUrl: string;
    websocketBaseUrl: string;
    timeout: number;
    maxRetries: number;
    defaultHeaders: { [prop: string]: string };
    defaultQuery: googleProtobuf001.Struct.AsProtobufJSON | null;
    strictResponseValidation: boolean;
    model: string;
    frequencyPenalty: number;
    logitBias: { [prop: string]: number };
    logprobs: boolean;
    maxCompletionTokens: number;
    maxTokens: number;
    metadata: googleProtobuf001.Struct.AsProtobufJSON | null;
    n: number;
    presencePenalty: number;
    promptCacheKey: string;
    reasoningEffort: string;
    seed: string;
    serviceTier: string;
    stop: string[];
    store: boolean;
    temperature: number;
    topLogprobs: number;
    topP: number;
    user: string;
    verbosity: string;
    extraHeaders: googleProtobuf001.Struct.AsProtobufJSON | null;
    extraQuery: googleProtobuf001.Struct.AsProtobufJSON | null;
    extraBody: googleProtobuf001.Struct.AsProtobufJSON | null;
  }

  /**
   * Message implementation for ondewo.s2t.OpenaiLlmOptions.DefaultHeadersEntry
   */
  export class DefaultHeadersEntry implements GrpcMessage {
    static id = 'ondewo.s2t.OpenaiLlmOptions.DefaultHeadersEntry';

    /**
     * Deserialize binary data to message
     * @param instance message instance
     */
    static deserializeBinary(bytes: ByteSource) {
      const instance = new DefaultHeadersEntry();
      DefaultHeadersEntry.deserializeBinaryFromReader(
        instance,
        new BinaryReader(bytes)
      );
      return instance;
    }

    /**
     * Check all the properties and set default protobuf values if necessary
     * @param _instance message instance
     */
    static refineValues(_instance: DefaultHeadersEntry) {
      _instance.key = _instance.key || '';
      _instance.value = _instance.value || '';
    }

    /**
     * Deserializes / reads binary message into message instance using provided binary reader
     * @param _instance message instance
     * @param _reader binary reader instance
     */
    static deserializeBinaryFromReader(
      _instance: DefaultHeadersEntry,
      _reader: BinaryReader
    ) {
      while (_reader.nextField()) {
        if (_reader.isEndGroup()) break;

        switch (_reader.getFieldNumber()) {
          case 1:
            _instance.key = _reader.readString();
            break;
          case 2:
            _instance.value = _reader.readString();
            break;
          default:
            _reader.skipField();
        }
      }

      DefaultHeadersEntry.refineValues(_instance);
    }

    /**
     * Serializes a message to binary format using provided binary reader
     * @param _instance message instance
     * @param _writer binary writer instance
     */
    static serializeBinaryToWriter(
      _instance: DefaultHeadersEntry,
      _writer: BinaryWriter
    ) {
      if (_instance.key) {
        _writer.writeString(1, _instance.key);
      }
      if (_instance.value) {
        _writer.writeString(2, _instance.value);
      }
    }

    private _key: string;
    private _value: string;

    /**
     * Message constructor. Initializes the properties and applies default Protobuf values if necessary
     * @param _value initial values object or instance of DefaultHeadersEntry to deeply clone from
     */
    constructor(_value?: RecursivePartial<DefaultHeadersEntry.AsObject>) {
      _value = _value || {};
      this.key = _value.key;
      this.value = _value.value;
      DefaultHeadersEntry.refineValues(this);
    }
    get key(): string {
      return this._key;
    }
    set key(value: string) {
      this._key = value;
    }
    get value(): string {
      return this._value;
    }
    set value(value: string) {
      this._value = value;
    }

    /**
     * Serialize message to binary data
     * @param instance message instance
     */
    serializeBinary() {
      const writer = new BinaryWriter();
      DefaultHeadersEntry.serializeBinaryToWriter(this, writer);
      return writer.getResultBuffer();
    }

    /**
     * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
     */
    toObject(): DefaultHeadersEntry.AsObject {
      return {
        key: this.key,
        value: this.value
      };
    }

    /**
     * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
     */
    toJSON() {
      return this.toObject();
    }

    /**
     * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
     * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
     * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
     */
    toProtobufJSON(
      // @ts-ignore
      options?: ToProtobufJSONOptions
    ): DefaultHeadersEntry.AsProtobufJSON {
      return {
        key: this.key,
        value: this.value
      };
    }
  }
  export module DefaultHeadersEntry {
    /**
     * Standard JavaScript object representation for DefaultHeadersEntry
     */
    export interface AsObject {
      key: string;
      value: string;
    }

    /**
     * Protobuf JSON representation for DefaultHeadersEntry
     */
    export interface AsProtobufJSON {
      key: string;
      value: string;
    }
  }

  /**
   * Message implementation for ondewo.s2t.OpenaiLlmOptions.LogitBiasEntry
   */
  export class LogitBiasEntry implements GrpcMessage {
    static id = 'ondewo.s2t.OpenaiLlmOptions.LogitBiasEntry';

    /**
     * Deserialize binary data to message
     * @param instance message instance
     */
    static deserializeBinary(bytes: ByteSource) {
      const instance = new LogitBiasEntry();
      LogitBiasEntry.deserializeBinaryFromReader(
        instance,
        new BinaryReader(bytes)
      );
      return instance;
    }

    /**
     * Check all the properties and set default protobuf values if necessary
     * @param _instance message instance
     */
    static refineValues(_instance: LogitBiasEntry) {
      _instance.key = _instance.key || '';
      _instance.value = _instance.value || 0;
    }

    /**
     * Deserializes / reads binary message into message instance using provided binary reader
     * @param _instance message instance
     * @param _reader binary reader instance
     */
    static deserializeBinaryFromReader(
      _instance: LogitBiasEntry,
      _reader: BinaryReader
    ) {
      while (_reader.nextField()) {
        if (_reader.isEndGroup()) break;

        switch (_reader.getFieldNumber()) {
          case 1:
            _instance.key = _reader.readString();
            break;
          case 2:
            _instance.value = _reader.readInt32();
            break;
          default:
            _reader.skipField();
        }
      }

      LogitBiasEntry.refineValues(_instance);
    }

    /**
     * Serializes a message to binary format using provided binary reader
     * @param _instance message instance
     * @param _writer binary writer instance
     */
    static serializeBinaryToWriter(
      _instance: LogitBiasEntry,
      _writer: BinaryWriter
    ) {
      if (_instance.key) {
        _writer.writeString(1, _instance.key);
      }
      if (_instance.value) {
        _writer.writeInt32(2, _instance.value);
      }
    }

    private _key: string;
    private _value: number;

    /**
     * Message constructor. Initializes the properties and applies default Protobuf values if necessary
     * @param _value initial values object or instance of LogitBiasEntry to deeply clone from
     */
    constructor(_value?: RecursivePartial<LogitBiasEntry.AsObject>) {
      _value = _value || {};
      this.key = _value.key;
      this.value = _value.value;
      LogitBiasEntry.refineValues(this);
    }
    get key(): string {
      return this._key;
    }
    set key(value: string) {
      this._key = value;
    }
    get value(): number {
      return this._value;
    }
    set value(value: number) {
      this._value = value;
    }

    /**
     * Serialize message to binary data
     * @param instance message instance
     */
    serializeBinary() {
      const writer = new BinaryWriter();
      LogitBiasEntry.serializeBinaryToWriter(this, writer);
      return writer.getResultBuffer();
    }

    /**
     * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
     */
    toObject(): LogitBiasEntry.AsObject {
      return {
        key: this.key,
        value: this.value
      };
    }

    /**
     * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
     */
    toJSON() {
      return this.toObject();
    }

    /**
     * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
     * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
     * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
     */
    toProtobufJSON(
      // @ts-ignore
      options?: ToProtobufJSONOptions
    ): LogitBiasEntry.AsProtobufJSON {
      return {
        key: this.key,
        value: this.value
      };
    }
  }
  export module LogitBiasEntry {
    /**
     * Standard JavaScript object representation for LogitBiasEntry
     */
    export interface AsObject {
      key: string;
      value: number;
    }

    /**
     * Protobuf JSON representation for LogitBiasEntry
     */
    export interface AsProtobufJSON {
      key: string;
      value: number;
    }
  }
}

/**
 * Message implementation for ondewo.s2t.VoiceActivityDetection
 */
export class VoiceActivityDetection implements GrpcMessage {
  static id = 'ondewo.s2t.VoiceActivityDetection';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new VoiceActivityDetection();
    VoiceActivityDetection.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: VoiceActivityDetection) {
    _instance.active = _instance.active || '';
    _instance.samplingRate = _instance.samplingRate || '0';
    _instance.pyannote = _instance.pyannote || undefined;
    _instance.silero = _instance.silero || undefined;
    _instance.wespeakerTsd = _instance.wespeakerTsd || undefined;
    _instance.vadMethod = _instance.vadMethod || 0;
    _instance.tsdMethod = _instance.tsdMethod || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: VoiceActivityDetection,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readString();
          break;
        case 2:
          _instance.samplingRate = _reader.readInt64String();
          break;
        case 3:
          _instance.pyannote = new Pyannote();
          _reader.readMessage(
            _instance.pyannote,
            Pyannote.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.silero = new Silero();
          _reader.readMessage(
            _instance.silero,
            Silero.deserializeBinaryFromReader
          );
          break;
        case 5:
          _instance.wespeakerTsd = new WespeakerTsd();
          _reader.readMessage(
            _instance.wespeakerTsd,
            WespeakerTsd.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.vadMethod = _reader.readEnum();
          break;
        case 7:
          _instance.tsdMethod = _reader.readEnum();
          break;
        default:
          _reader.skipField();
      }
    }

    VoiceActivityDetection.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: VoiceActivityDetection,
    _writer: BinaryWriter
  ) {
    if (_instance.active) {
      _writer.writeString(1, _instance.active);
    }
    if (_instance.samplingRate) {
      _writer.writeInt64String(2, _instance.samplingRate);
    }
    if (_instance.pyannote) {
      _writer.writeMessage(
        3,
        _instance.pyannote as any,
        Pyannote.serializeBinaryToWriter
      );
    }
    if (_instance.silero) {
      _writer.writeMessage(
        4,
        _instance.silero as any,
        Silero.serializeBinaryToWriter
      );
    }
    if (_instance.wespeakerTsd) {
      _writer.writeMessage(
        5,
        _instance.wespeakerTsd as any,
        WespeakerTsd.serializeBinaryToWriter
      );
    }
    if (_instance.vadMethod) {
      _writer.writeEnum(6, _instance.vadMethod);
    }
    if (_instance.tsdMethod) {
      _writer.writeEnum(7, _instance.tsdMethod);
    }
  }

  private _active: string;
  private _samplingRate: string;
  private _pyannote?: Pyannote;
  private _silero?: Silero;
  private _wespeakerTsd?: WespeakerTsd;
  private _vadMethod: VadMethod;
  private _tsdMethod: TsdMethod;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of VoiceActivityDetection to deeply clone from
   */
  constructor(_value?: RecursivePartial<VoiceActivityDetection.AsObject>) {
    _value = _value || {};
    this.active = _value.active;
    this.samplingRate = _value.samplingRate;
    this.pyannote = _value.pyannote ? new Pyannote(_value.pyannote) : undefined;
    this.silero = _value.silero ? new Silero(_value.silero) : undefined;
    this.wespeakerTsd = _value.wespeakerTsd
      ? new WespeakerTsd(_value.wespeakerTsd)
      : undefined;
    this.vadMethod = _value.vadMethod;
    this.tsdMethod = _value.tsdMethod;
    VoiceActivityDetection.refineValues(this);
  }
  get active(): string {
    return this._active;
  }
  set active(value: string) {
    this._active = value;
  }
  get samplingRate(): string {
    return this._samplingRate;
  }
  set samplingRate(value: string) {
    this._samplingRate = value;
  }
  get pyannote(): Pyannote | undefined {
    return this._pyannote;
  }
  set pyannote(value: Pyannote | undefined) {
    this._pyannote = value;
  }
  get silero(): Silero | undefined {
    return this._silero;
  }
  set silero(value: Silero | undefined) {
    this._silero = value;
  }
  get wespeakerTsd(): WespeakerTsd | undefined {
    return this._wespeakerTsd;
  }
  set wespeakerTsd(value: WespeakerTsd | undefined) {
    this._wespeakerTsd = value;
  }
  get vadMethod(): VadMethod {
    return this._vadMethod;
  }
  set vadMethod(value: VadMethod) {
    this._vadMethod = value;
  }
  get tsdMethod(): TsdMethod {
    return this._tsdMethod;
  }
  set tsdMethod(value: TsdMethod) {
    this._tsdMethod = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    VoiceActivityDetection.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): VoiceActivityDetection.AsObject {
    return {
      active: this.active,
      samplingRate: this.samplingRate,
      pyannote: this.pyannote ? this.pyannote.toObject() : undefined,
      silero: this.silero ? this.silero.toObject() : undefined,
      wespeakerTsd: this.wespeakerTsd
        ? this.wespeakerTsd.toObject()
        : undefined,
      vadMethod: this.vadMethod,
      tsdMethod: this.tsdMethod
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): VoiceActivityDetection.AsProtobufJSON {
    return {
      active: this.active,
      samplingRate: this.samplingRate,
      pyannote: this.pyannote ? this.pyannote.toProtobufJSON(options) : null,
      silero: this.silero ? this.silero.toProtobufJSON(options) : null,
      wespeakerTsd: this.wespeakerTsd
        ? this.wespeakerTsd.toProtobufJSON(options)
        : null,
      vadMethod:
        VadMethod[
          this.vadMethod === null || this.vadMethod === undefined
            ? 0
            : this.vadMethod
        ],
      tsdMethod:
        TsdMethod[
          this.tsdMethod === null || this.tsdMethod === undefined
            ? 0
            : this.tsdMethod
        ]
    };
  }
}
export module VoiceActivityDetection {
  /**
   * Standard JavaScript object representation for VoiceActivityDetection
   */
  export interface AsObject {
    active: string;
    samplingRate: string;
    pyannote?: Pyannote.AsObject;
    silero?: Silero.AsObject;
    wespeakerTsd?: WespeakerTsd.AsObject;
    vadMethod: VadMethod;
    tsdMethod: TsdMethod;
  }

  /**
   * Protobuf JSON representation for VoiceActivityDetection
   */
  export interface AsProtobufJSON {
    active: string;
    samplingRate: string;
    pyannote: Pyannote.AsProtobufJSON | null;
    silero: Silero.AsProtobufJSON | null;
    wespeakerTsd: WespeakerTsd.AsProtobufJSON | null;
    vadMethod: string;
    tsdMethod: string;
  }
}

/**
 * Message implementation for ondewo.s2t.Pyannote
 */
export class Pyannote implements GrpcMessage {
  static id = 'ondewo.s2t.Pyannote';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Pyannote();
    Pyannote.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Pyannote) {
    _instance.modelName = _instance.modelName || '';
    _instance.minAudioSize = _instance.minAudioSize || '0';
    _instance.minDurationOff = _instance.minDurationOff || 0;
    _instance.minDurationOn = _instance.minDurationOn || 0;
    _instance.tritonServerHost = _instance.tritonServerHost || '';
    _instance.tritonServerPort = _instance.tritonServerPort || '0';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Pyannote,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.modelName = _reader.readString();
          break;
        case 2:
          _instance.minAudioSize = _reader.readInt64String();
          break;
        case 3:
          _instance.minDurationOff = _reader.readFloat();
          break;
        case 4:
          _instance.minDurationOn = _reader.readFloat();
          break;
        case 5:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 6:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    Pyannote.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: Pyannote, _writer: BinaryWriter) {
    if (_instance.modelName) {
      _writer.writeString(1, _instance.modelName);
    }
    if (_instance.minAudioSize) {
      _writer.writeInt64String(2, _instance.minAudioSize);
    }
    if (_instance.minDurationOff) {
      _writer.writeFloat(3, _instance.minDurationOff);
    }
    if (_instance.minDurationOn) {
      _writer.writeFloat(4, _instance.minDurationOn);
    }
    if (_instance.tritonServerHost) {
      _writer.writeString(5, _instance.tritonServerHost);
    }
    if (_instance.tritonServerPort) {
      _writer.writeInt64String(6, _instance.tritonServerPort);
    }
  }

  private _modelName: string;
  private _minAudioSize: string;
  private _minDurationOff: number;
  private _minDurationOn: number;
  private _tritonServerHost: string;
  private _tritonServerPort: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Pyannote to deeply clone from
   */
  constructor(_value?: RecursivePartial<Pyannote.AsObject>) {
    _value = _value || {};
    this.modelName = _value.modelName;
    this.minAudioSize = _value.minAudioSize;
    this.minDurationOff = _value.minDurationOff;
    this.minDurationOn = _value.minDurationOn;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    Pyannote.refineValues(this);
  }
  get modelName(): string {
    return this._modelName;
  }
  set modelName(value: string) {
    this._modelName = value;
  }
  get minAudioSize(): string {
    return this._minAudioSize;
  }
  set minAudioSize(value: string) {
    this._minAudioSize = value;
  }
  get minDurationOff(): number {
    return this._minDurationOff;
  }
  set minDurationOff(value: number) {
    this._minDurationOff = value;
  }
  get minDurationOn(): number {
    return this._minDurationOn;
  }
  set minDurationOn(value: number) {
    this._minDurationOn = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Pyannote.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Pyannote.AsObject {
    return {
      modelName: this.modelName,
      minAudioSize: this.minAudioSize,
      minDurationOff: this.minDurationOff,
      minDurationOn: this.minDurationOn,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Pyannote.AsProtobufJSON {
    return {
      modelName: this.modelName,
      minAudioSize: this.minAudioSize,
      minDurationOff: this.minDurationOff,
      minDurationOn: this.minDurationOn,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }
}
export module Pyannote {
  /**
   * Standard JavaScript object representation for Pyannote
   */
  export interface AsObject {
    modelName: string;
    minAudioSize: string;
    minDurationOff: number;
    minDurationOn: number;
    tritonServerHost: string;
    tritonServerPort: string;
  }

  /**
   * Protobuf JSON representation for Pyannote
   */
  export interface AsProtobufJSON {
    modelName: string;
    minAudioSize: string;
    minDurationOff: number;
    minDurationOn: number;
    tritonServerHost: string;
    tritonServerPort: string;
  }
}

/**
 * Message implementation for ondewo.s2t.Silero
 */
export class Silero implements GrpcMessage {
  static id = 'ondewo.s2t.Silero';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Silero();
    Silero.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Silero) {
    _instance.modelName = _instance.modelName || '';
    _instance.minAudioSize = _instance.minAudioSize || '0';
    _instance.tritonServerHost = _instance.tritonServerHost || '';
    _instance.tritonServerPort = _instance.tritonServerPort || '0';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(_instance: Silero, _reader: BinaryReader) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.modelName = _reader.readString();
          break;
        case 2:
          _instance.minAudioSize = _reader.readInt64String();
          break;
        case 3:
          _instance.threshold = _reader.readFloat();
          break;
        case 4:
          _instance.minSpeechDurationMs = _reader.readFloat();
          break;
        case 5:
          _instance.minSilenceDurationMs = _reader.readFloat();
          break;
        case 6:
          _instance.speechPadMs = _reader.readFloat();
          break;
        case 7:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 8:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    Silero.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: Silero, _writer: BinaryWriter) {
    if (_instance.modelName) {
      _writer.writeString(1, _instance.modelName);
    }
    if (_instance.minAudioSize) {
      _writer.writeInt64String(2, _instance.minAudioSize);
    }
    if (_instance.threshold !== undefined && _instance.threshold !== null) {
      _writer.writeFloat(3, _instance.threshold);
    }
    if (
      _instance.minSpeechDurationMs !== undefined &&
      _instance.minSpeechDurationMs !== null
    ) {
      _writer.writeFloat(4, _instance.minSpeechDurationMs);
    }
    if (
      _instance.minSilenceDurationMs !== undefined &&
      _instance.minSilenceDurationMs !== null
    ) {
      _writer.writeFloat(5, _instance.minSilenceDurationMs);
    }
    if (_instance.speechPadMs !== undefined && _instance.speechPadMs !== null) {
      _writer.writeFloat(6, _instance.speechPadMs);
    }
    if (_instance.tritonServerHost) {
      _writer.writeString(7, _instance.tritonServerHost);
    }
    if (_instance.tritonServerPort) {
      _writer.writeInt64String(8, _instance.tritonServerPort);
    }
  }

  private _modelName: string;
  private _minAudioSize: string;
  private _threshold: number;
  private _minSpeechDurationMs: number;
  private _minSilenceDurationMs: number;
  private _speechPadMs: number;
  private _tritonServerHost: string;
  private _tritonServerPort: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Silero to deeply clone from
   */
  constructor(_value?: RecursivePartial<Silero.AsObject>) {
    _value = _value || {};
    this.modelName = _value.modelName;
    this.minAudioSize = _value.minAudioSize;
    this.threshold = _value.threshold;
    this.minSpeechDurationMs = _value.minSpeechDurationMs;
    this.minSilenceDurationMs = _value.minSilenceDurationMs;
    this.speechPadMs = _value.speechPadMs;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    Silero.refineValues(this);
  }
  get modelName(): string {
    return this._modelName;
  }
  set modelName(value: string) {
    this._modelName = value;
  }
  get minAudioSize(): string {
    return this._minAudioSize;
  }
  set minAudioSize(value: string) {
    this._minAudioSize = value;
  }
  get threshold(): number {
    return this._threshold;
  }
  set threshold(value: number) {
    this._threshold = value;
  }
  get minSpeechDurationMs(): number {
    return this._minSpeechDurationMs;
  }
  set minSpeechDurationMs(value: number) {
    this._minSpeechDurationMs = value;
  }
  get minSilenceDurationMs(): number {
    return this._minSilenceDurationMs;
  }
  set minSilenceDurationMs(value: number) {
    this._minSilenceDurationMs = value;
  }
  get speechPadMs(): number {
    return this._speechPadMs;
  }
  set speechPadMs(value: number) {
    this._speechPadMs = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Silero.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Silero.AsObject {
    return {
      modelName: this.modelName,
      minAudioSize: this.minAudioSize,
      threshold: this.threshold,
      minSpeechDurationMs: this.minSpeechDurationMs,
      minSilenceDurationMs: this.minSilenceDurationMs,
      speechPadMs: this.speechPadMs,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Silero.AsProtobufJSON {
    return {
      modelName: this.modelName,
      minAudioSize: this.minAudioSize,
      threshold: this.threshold,
      minSpeechDurationMs: this.minSpeechDurationMs,
      minSilenceDurationMs: this.minSilenceDurationMs,
      speechPadMs: this.speechPadMs,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort
    };
  }
}
export module Silero {
  /**
   * Standard JavaScript object representation for Silero
   */
  export interface AsObject {
    modelName: string;
    minAudioSize: string;
    threshold: number;
    minSpeechDurationMs: number;
    minSilenceDurationMs: number;
    speechPadMs: number;
    tritonServerHost: string;
    tritonServerPort: string;
  }

  /**
   * Protobuf JSON representation for Silero
   */
  export interface AsProtobufJSON {
    modelName: string;
    minAudioSize: string;
    threshold: number;
    minSpeechDurationMs: number;
    minSilenceDurationMs: number;
    speechPadMs: number;
    tritonServerHost: string;
    tritonServerPort: string;
  }
}

/**
 * Message implementation for ondewo.s2t.WespeakerTsd
 */
export class WespeakerTsd implements GrpcMessage {
  static id = 'ondewo.s2t.WespeakerTsd';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new WespeakerTsd();
    WespeakerTsd.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: WespeakerTsd) {
    _instance.active = _instance.active || false;
    _instance.modelName = _instance.modelName || '';
    _instance.tritonServerHost = _instance.tritonServerHost || '';
    _instance.tritonServerPort = _instance.tritonServerPort || '0';
    _instance.referenceMaxLength = _instance.referenceMaxLength || 0;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: WespeakerTsd,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readBool();
          break;
        case 2:
          _instance.modelName = _reader.readString();
          break;
        case 3:
          _instance.tritonServerHost = _reader.readString();
          break;
        case 4:
          _instance.tritonServerPort = _reader.readInt64String();
          break;
        case 5:
          _instance.similarityThreshold = _reader.readFloat();
          break;
        case 6:
          _instance.minAudioLength = _reader.readFloat();
          break;
        case 7:
          _instance.referenceMaxLength = _reader.readFloat();
          break;
        default:
          _reader.skipField();
      }
    }

    WespeakerTsd.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: WespeakerTsd,
    _writer: BinaryWriter
  ) {
    if (_instance.active) {
      _writer.writeBool(1, _instance.active);
    }
    if (_instance.modelName) {
      _writer.writeString(2, _instance.modelName);
    }
    if (_instance.tritonServerHost) {
      _writer.writeString(3, _instance.tritonServerHost);
    }
    if (_instance.tritonServerPort) {
      _writer.writeInt64String(4, _instance.tritonServerPort);
    }
    if (
      _instance.similarityThreshold !== undefined &&
      _instance.similarityThreshold !== null
    ) {
      _writer.writeFloat(5, _instance.similarityThreshold);
    }
    if (
      _instance.minAudioLength !== undefined &&
      _instance.minAudioLength !== null
    ) {
      _writer.writeFloat(6, _instance.minAudioLength);
    }
    if (_instance.referenceMaxLength) {
      _writer.writeFloat(7, _instance.referenceMaxLength);
    }
  }

  private _active: boolean;
  private _modelName: string;
  private _tritonServerHost: string;
  private _tritonServerPort: string;
  private _similarityThreshold: number;
  private _minAudioLength: number;
  private _referenceMaxLength: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of WespeakerTsd to deeply clone from
   */
  constructor(_value?: RecursivePartial<WespeakerTsd.AsObject>) {
    _value = _value || {};
    this.active = _value.active;
    this.modelName = _value.modelName;
    this.tritonServerHost = _value.tritonServerHost;
    this.tritonServerPort = _value.tritonServerPort;
    this.similarityThreshold = _value.similarityThreshold;
    this.minAudioLength = _value.minAudioLength;
    this.referenceMaxLength = _value.referenceMaxLength;
    WespeakerTsd.refineValues(this);
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get modelName(): string {
    return this._modelName;
  }
  set modelName(value: string) {
    this._modelName = value;
  }
  get tritonServerHost(): string {
    return this._tritonServerHost;
  }
  set tritonServerHost(value: string) {
    this._tritonServerHost = value;
  }
  get tritonServerPort(): string {
    return this._tritonServerPort;
  }
  set tritonServerPort(value: string) {
    this._tritonServerPort = value;
  }
  get similarityThreshold(): number {
    return this._similarityThreshold;
  }
  set similarityThreshold(value: number) {
    this._similarityThreshold = value;
  }
  get minAudioLength(): number {
    return this._minAudioLength;
  }
  set minAudioLength(value: number) {
    this._minAudioLength = value;
  }
  get referenceMaxLength(): number {
    return this._referenceMaxLength;
  }
  set referenceMaxLength(value: number) {
    this._referenceMaxLength = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    WespeakerTsd.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): WespeakerTsd.AsObject {
    return {
      active: this.active,
      modelName: this.modelName,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort,
      similarityThreshold: this.similarityThreshold,
      minAudioLength: this.minAudioLength,
      referenceMaxLength: this.referenceMaxLength
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): WespeakerTsd.AsProtobufJSON {
    return {
      active: this.active,
      modelName: this.modelName,
      tritonServerHost: this.tritonServerHost,
      tritonServerPort: this.tritonServerPort,
      similarityThreshold: this.similarityThreshold,
      minAudioLength: this.minAudioLength,
      referenceMaxLength: this.referenceMaxLength
    };
  }
}
export module WespeakerTsd {
  /**
   * Standard JavaScript object representation for WespeakerTsd
   */
  export interface AsObject {
    active: boolean;
    modelName: string;
    tritonServerHost: string;
    tritonServerPort: string;
    similarityThreshold: number;
    minAudioLength: number;
    referenceMaxLength: number;
  }

  /**
   * Protobuf JSON representation for WespeakerTsd
   */
  export interface AsProtobufJSON {
    active: boolean;
    modelName: string;
    tritonServerHost: string;
    tritonServerPort: string;
    similarityThreshold: number;
    minAudioLength: number;
    referenceMaxLength: number;
  }
}

/**
 * Message implementation for ondewo.s2t.PostProcessing
 */
export class PostProcessing implements GrpcMessage {
  static id = 'ondewo.s2t.PostProcessing';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new PostProcessing();
    PostProcessing.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: PostProcessing) {
    _instance.pipeline = _instance.pipeline || [];
    _instance.postProcessors = _instance.postProcessors || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: PostProcessing,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.pipeline = _instance.pipeline || []).push(
            _reader.readString()
          );
          break;
        case 2:
          _instance.postProcessors = new PostProcessors();
          _reader.readMessage(
            _instance.postProcessors,
            PostProcessors.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    PostProcessing.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: PostProcessing,
    _writer: BinaryWriter
  ) {
    if (_instance.pipeline && _instance.pipeline.length) {
      _writer.writeRepeatedString(1, _instance.pipeline);
    }
    if (_instance.postProcessors) {
      _writer.writeMessage(
        2,
        _instance.postProcessors as any,
        PostProcessors.serializeBinaryToWriter
      );
    }
  }

  private _pipeline: string[];
  private _postProcessors?: PostProcessors;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of PostProcessing to deeply clone from
   */
  constructor(_value?: RecursivePartial<PostProcessing.AsObject>) {
    _value = _value || {};
    this.pipeline = (_value.pipeline || []).slice();
    this.postProcessors = _value.postProcessors
      ? new PostProcessors(_value.postProcessors)
      : undefined;
    PostProcessing.refineValues(this);
  }
  get pipeline(): string[] {
    return this._pipeline;
  }
  set pipeline(value: string[]) {
    this._pipeline = value;
  }
  get postProcessors(): PostProcessors | undefined {
    return this._postProcessors;
  }
  set postProcessors(value: PostProcessors | undefined) {
    this._postProcessors = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    PostProcessing.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): PostProcessing.AsObject {
    return {
      pipeline: (this.pipeline || []).slice(),
      postProcessors: this.postProcessors
        ? this.postProcessors.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): PostProcessing.AsProtobufJSON {
    return {
      pipeline: (this.pipeline || []).slice(),
      postProcessors: this.postProcessors
        ? this.postProcessors.toProtobufJSON(options)
        : null
    };
  }
}
export module PostProcessing {
  /**
   * Standard JavaScript object representation for PostProcessing
   */
  export interface AsObject {
    pipeline: string[];
    postProcessors?: PostProcessors.AsObject;
  }

  /**
   * Protobuf JSON representation for PostProcessing
   */
  export interface AsProtobufJSON {
    pipeline: string[];
    postProcessors: PostProcessors.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.PostProcessors
 */
export class PostProcessors implements GrpcMessage {
  static id = 'ondewo.s2t.PostProcessors';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new PostProcessors();
    PostProcessors.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: PostProcessors) {
    _instance.symSpell = _instance.symSpell || undefined;
    _instance.normalization = _instance.normalization || undefined;
    _instance.llmPostProcessing = _instance.llmPostProcessing || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: PostProcessors,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.symSpell = new SymSpell();
          _reader.readMessage(
            _instance.symSpell,
            SymSpell.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.normalization = new S2tNormalization();
          _reader.readMessage(
            _instance.normalization,
            S2tNormalization.deserializeBinaryFromReader
          );
          break;
        case 3:
          _instance.llmPostProcessing = new S2tLlmPostProcessing();
          _reader.readMessage(
            _instance.llmPostProcessing,
            S2tLlmPostProcessing.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    PostProcessors.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: PostProcessors,
    _writer: BinaryWriter
  ) {
    if (_instance.symSpell) {
      _writer.writeMessage(
        1,
        _instance.symSpell as any,
        SymSpell.serializeBinaryToWriter
      );
    }
    if (_instance.normalization) {
      _writer.writeMessage(
        2,
        _instance.normalization as any,
        S2tNormalization.serializeBinaryToWriter
      );
    }
    if (_instance.llmPostProcessing) {
      _writer.writeMessage(
        3,
        _instance.llmPostProcessing as any,
        S2tLlmPostProcessing.serializeBinaryToWriter
      );
    }
  }

  private _symSpell?: SymSpell;
  private _normalization?: S2tNormalization;
  private _llmPostProcessing?: S2tLlmPostProcessing;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of PostProcessors to deeply clone from
   */
  constructor(_value?: RecursivePartial<PostProcessors.AsObject>) {
    _value = _value || {};
    this.symSpell = _value.symSpell ? new SymSpell(_value.symSpell) : undefined;
    this.normalization = _value.normalization
      ? new S2tNormalization(_value.normalization)
      : undefined;
    this.llmPostProcessing = _value.llmPostProcessing
      ? new S2tLlmPostProcessing(_value.llmPostProcessing)
      : undefined;
    PostProcessors.refineValues(this);
  }
  get symSpell(): SymSpell | undefined {
    return this._symSpell;
  }
  set symSpell(value: SymSpell | undefined) {
    this._symSpell = value;
  }
  get normalization(): S2tNormalization | undefined {
    return this._normalization;
  }
  set normalization(value: S2tNormalization | undefined) {
    this._normalization = value;
  }
  get llmPostProcessing(): S2tLlmPostProcessing | undefined {
    return this._llmPostProcessing;
  }
  set llmPostProcessing(value: S2tLlmPostProcessing | undefined) {
    this._llmPostProcessing = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    PostProcessors.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): PostProcessors.AsObject {
    return {
      symSpell: this.symSpell ? this.symSpell.toObject() : undefined,
      normalization: this.normalization
        ? this.normalization.toObject()
        : undefined,
      llmPostProcessing: this.llmPostProcessing
        ? this.llmPostProcessing.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): PostProcessors.AsProtobufJSON {
    return {
      symSpell: this.symSpell ? this.symSpell.toProtobufJSON(options) : null,
      normalization: this.normalization
        ? this.normalization.toProtobufJSON(options)
        : null,
      llmPostProcessing: this.llmPostProcessing
        ? this.llmPostProcessing.toProtobufJSON(options)
        : null
    };
  }
}
export module PostProcessors {
  /**
   * Standard JavaScript object representation for PostProcessors
   */
  export interface AsObject {
    symSpell?: SymSpell.AsObject;
    normalization?: S2tNormalization.AsObject;
    llmPostProcessing?: S2tLlmPostProcessing.AsObject;
  }

  /**
   * Protobuf JSON representation for PostProcessors
   */
  export interface AsProtobufJSON {
    symSpell: SymSpell.AsProtobufJSON | null;
    normalization: S2tNormalization.AsProtobufJSON | null;
    llmPostProcessing: S2tLlmPostProcessing.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.SymSpell
 */
export class SymSpell implements GrpcMessage {
  static id = 'ondewo.s2t.SymSpell';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new SymSpell();
    SymSpell.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: SymSpell) {
    _instance.dictPath = _instance.dictPath || '';
    _instance.maxDictionaryEditDistance =
      _instance.maxDictionaryEditDistance || '0';
    _instance.prefixLength = _instance.prefixLength || '0';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: SymSpell,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.dictPath = _reader.readString();
          break;
        case 2:
          _instance.maxDictionaryEditDistance = _reader.readInt64String();
          break;
        case 3:
          _instance.prefixLength = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    SymSpell.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: SymSpell, _writer: BinaryWriter) {
    if (_instance.dictPath) {
      _writer.writeString(1, _instance.dictPath);
    }
    if (_instance.maxDictionaryEditDistance) {
      _writer.writeInt64String(2, _instance.maxDictionaryEditDistance);
    }
    if (_instance.prefixLength) {
      _writer.writeInt64String(3, _instance.prefixLength);
    }
  }

  private _dictPath: string;
  private _maxDictionaryEditDistance: string;
  private _prefixLength: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of SymSpell to deeply clone from
   */
  constructor(_value?: RecursivePartial<SymSpell.AsObject>) {
    _value = _value || {};
    this.dictPath = _value.dictPath;
    this.maxDictionaryEditDistance = _value.maxDictionaryEditDistance;
    this.prefixLength = _value.prefixLength;
    SymSpell.refineValues(this);
  }
  get dictPath(): string {
    return this._dictPath;
  }
  set dictPath(value: string) {
    this._dictPath = value;
  }
  get maxDictionaryEditDistance(): string {
    return this._maxDictionaryEditDistance;
  }
  set maxDictionaryEditDistance(value: string) {
    this._maxDictionaryEditDistance = value;
  }
  get prefixLength(): string {
    return this._prefixLength;
  }
  set prefixLength(value: string) {
    this._prefixLength = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    SymSpell.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): SymSpell.AsObject {
    return {
      dictPath: this.dictPath,
      maxDictionaryEditDistance: this.maxDictionaryEditDistance,
      prefixLength: this.prefixLength
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): SymSpell.AsProtobufJSON {
    return {
      dictPath: this.dictPath,
      maxDictionaryEditDistance: this.maxDictionaryEditDistance,
      prefixLength: this.prefixLength
    };
  }
}
export module SymSpell {
  /**
   * Standard JavaScript object representation for SymSpell
   */
  export interface AsObject {
    dictPath: string;
    maxDictionaryEditDistance: string;
    prefixLength: string;
  }

  /**
   * Protobuf JSON representation for SymSpell
   */
  export interface AsProtobufJSON {
    dictPath: string;
    maxDictionaryEditDistance: string;
    prefixLength: string;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tNormalization
 */
export class S2tNormalization implements GrpcMessage {
  static id = 'ondewo.s2t.S2tNormalization';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tNormalization();
    S2tNormalization.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tNormalization) {
    _instance.language = _instance.language || '';
    _instance.pipeline = _instance.pipeline || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tNormalization,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.language = _reader.readString();
          break;
        case 2:
          (_instance.pipeline = _instance.pipeline || []).push(
            _reader.readString()
          );
          break;
        default:
          _reader.skipField();
      }
    }

    S2tNormalization.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tNormalization,
    _writer: BinaryWriter
  ) {
    if (_instance.language) {
      _writer.writeString(1, _instance.language);
    }
    if (_instance.pipeline && _instance.pipeline.length) {
      _writer.writeRepeatedString(2, _instance.pipeline);
    }
  }

  private _language: string;
  private _pipeline: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tNormalization to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tNormalization.AsObject>) {
    _value = _value || {};
    this.language = _value.language;
    this.pipeline = (_value.pipeline || []).slice();
    S2tNormalization.refineValues(this);
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get pipeline(): string[] {
    return this._pipeline;
  }
  set pipeline(value: string[]) {
    this._pipeline = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tNormalization.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tNormalization.AsObject {
    return {
      language: this.language,
      pipeline: (this.pipeline || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tNormalization.AsProtobufJSON {
    return {
      language: this.language,
      pipeline: (this.pipeline || []).slice()
    };
  }
}
export module S2tNormalization {
  /**
   * Standard JavaScript object representation for S2tNormalization
   */
  export interface AsObject {
    language: string;
    pipeline: string[];
  }

  /**
   * Protobuf JSON representation for S2tNormalization
   */
  export interface AsProtobufJSON {
    language: string;
    pipeline: string[];
  }
}

/**
 * Message implementation for ondewo.s2t.S2tLlmPostProcessing
 */
export class S2tLlmPostProcessing implements GrpcMessage {
  static id = 'ondewo.s2t.S2tLlmPostProcessing';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tLlmPostProcessing();
    S2tLlmPostProcessing.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tLlmPostProcessing) {
    _instance.s2tLlmPostProcessingOpenaiOptions =
      _instance.s2tLlmPostProcessingOpenaiOptions || undefined;
    _instance.s2tLlmPostProcessingCasingOptions =
      _instance.s2tLlmPostProcessingCasingOptions || undefined;
    _instance.s2tLlmPostProcessingPunctuationOptions =
      _instance.s2tLlmPostProcessingPunctuationOptions || undefined;
    _instance.s2tLlmPostProcessingSpellingCorrectionOptions =
      _instance.s2tLlmPostProcessingSpellingCorrectionOptions || undefined;
    _instance.s2tLlmPostProcessingSemanticCorrectionOptions =
      _instance.s2tLlmPostProcessingSemanticCorrectionOptions || undefined;
    _instance.s2tLlmPostProcessingTranslationOptions =
      _instance.s2tLlmPostProcessingTranslationOptions || undefined;
    _instance.s2tLlmPostProcessingInverseNormalizationOptions =
      _instance.s2tLlmPostProcessingInverseNormalizationOptions || undefined;
    _instance.s2tLlmPostProcessingNormalizationOptions =
      _instance.s2tLlmPostProcessingNormalizationOptions || undefined;
    _instance.s2tLlmPostProcessingSummarizationOptions =
      _instance.s2tLlmPostProcessingSummarizationOptions || undefined;
    _instance.s2tLlmPostProcessingUserPromptOptions =
      _instance.s2tLlmPostProcessingUserPromptOptions || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tLlmPostProcessing,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.s2tLlmPostProcessingOpenaiOptions = new OpenaiLlmOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingOpenaiOptions,
            OpenaiLlmOptions.deserializeBinaryFromReader
          );
          break;
        case 2:
          _instance.s2tLlmPostProcessingSystemPrompt = _reader.readString();
          break;
        case 3:
          _instance.s2tLlmPostProcessingEndingPrompt = _reader.readString();
          break;
        case 4:
          _instance.s2tLlmPostProcessingCasingOptions = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingCasingOptions,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 5:
          _instance.s2tLlmPostProcessingPunctuationOptions = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingPunctuationOptions,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.s2tLlmPostProcessingSpellingCorrectionOptions = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingSpellingCorrectionOptions,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 7:
          _instance.s2tLlmPostProcessingSemanticCorrectionOptions = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingSemanticCorrectionOptions,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 8:
          _instance.s2tLlmPostProcessingTranslationOptions = new S2tLlmPostProcessingTranslationOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingTranslationOptions,
            S2tLlmPostProcessingTranslationOptions.deserializeBinaryFromReader
          );
          break;
        case 9:
          _instance.s2tLlmPostProcessingInverseNormalizationOptions = new S2tLlmPostProcessingInverseNormalizationOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingInverseNormalizationOptions,
            S2tLlmPostProcessingInverseNormalizationOptions.deserializeBinaryFromReader
          );
          break;
        case 10:
          _instance.s2tLlmPostProcessingNormalizationOptions = new S2tLlmPostProcessingNormalizationOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingNormalizationOptions,
            S2tLlmPostProcessingNormalizationOptions.deserializeBinaryFromReader
          );
          break;
        case 11:
          _instance.s2tLlmPostProcessingSummarizationOptions = new S2tLlmPostProcessingSummarizationOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingSummarizationOptions,
            S2tLlmPostProcessingSummarizationOptions.deserializeBinaryFromReader
          );
          break;
        case 12:
          _instance.s2tLlmPostProcessingUserPromptOptions = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.s2tLlmPostProcessingUserPromptOptions,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    S2tLlmPostProcessing.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tLlmPostProcessing,
    _writer: BinaryWriter
  ) {
    if (_instance.s2tLlmPostProcessingOpenaiOptions) {
      _writer.writeMessage(
        1,
        _instance.s2tLlmPostProcessingOpenaiOptions as any,
        OpenaiLlmOptions.serializeBinaryToWriter
      );
    }
    if (
      _instance.s2tLlmPostProcessingSystemPrompt !== undefined &&
      _instance.s2tLlmPostProcessingSystemPrompt !== null
    ) {
      _writer.writeString(2, _instance.s2tLlmPostProcessingSystemPrompt);
    }
    if (
      _instance.s2tLlmPostProcessingEndingPrompt !== undefined &&
      _instance.s2tLlmPostProcessingEndingPrompt !== null
    ) {
      _writer.writeString(3, _instance.s2tLlmPostProcessingEndingPrompt);
    }
    if (_instance.s2tLlmPostProcessingCasingOptions) {
      _writer.writeMessage(
        4,
        _instance.s2tLlmPostProcessingCasingOptions as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingPunctuationOptions) {
      _writer.writeMessage(
        5,
        _instance.s2tLlmPostProcessingPunctuationOptions as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingSpellingCorrectionOptions) {
      _writer.writeMessage(
        6,
        _instance.s2tLlmPostProcessingSpellingCorrectionOptions as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingSemanticCorrectionOptions) {
      _writer.writeMessage(
        7,
        _instance.s2tLlmPostProcessingSemanticCorrectionOptions as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingTranslationOptions) {
      _writer.writeMessage(
        8,
        _instance.s2tLlmPostProcessingTranslationOptions as any,
        S2tLlmPostProcessingTranslationOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingInverseNormalizationOptions) {
      _writer.writeMessage(
        9,
        _instance.s2tLlmPostProcessingInverseNormalizationOptions as any,
        S2tLlmPostProcessingInverseNormalizationOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingNormalizationOptions) {
      _writer.writeMessage(
        10,
        _instance.s2tLlmPostProcessingNormalizationOptions as any,
        S2tLlmPostProcessingNormalizationOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingSummarizationOptions) {
      _writer.writeMessage(
        11,
        _instance.s2tLlmPostProcessingSummarizationOptions as any,
        S2tLlmPostProcessingSummarizationOptions.serializeBinaryToWriter
      );
    }
    if (_instance.s2tLlmPostProcessingUserPromptOptions) {
      _writer.writeMessage(
        12,
        _instance.s2tLlmPostProcessingUserPromptOptions as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
  }

  private _s2tLlmPostProcessingOpenaiOptions?: OpenaiLlmOptions;
  private _s2tLlmPostProcessingSystemPrompt: string;
  private _s2tLlmPostProcessingEndingPrompt: string;
  private _s2tLlmPostProcessingCasingOptions?: S2tLlmPostProcessingSubTaskOptions;
  private _s2tLlmPostProcessingPunctuationOptions?: S2tLlmPostProcessingSubTaskOptions;
  private _s2tLlmPostProcessingSpellingCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions;
  private _s2tLlmPostProcessingSemanticCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions;
  private _s2tLlmPostProcessingTranslationOptions?: S2tLlmPostProcessingTranslationOptions;
  private _s2tLlmPostProcessingInverseNormalizationOptions?: S2tLlmPostProcessingInverseNormalizationOptions;
  private _s2tLlmPostProcessingNormalizationOptions?: S2tLlmPostProcessingNormalizationOptions;
  private _s2tLlmPostProcessingSummarizationOptions?: S2tLlmPostProcessingSummarizationOptions;
  private _s2tLlmPostProcessingUserPromptOptions?: S2tLlmPostProcessingSubTaskOptions;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tLlmPostProcessing to deeply clone from
   */
  constructor(_value?: RecursivePartial<S2tLlmPostProcessing.AsObject>) {
    _value = _value || {};
    this.s2tLlmPostProcessingOpenaiOptions = _value.s2tLlmPostProcessingOpenaiOptions
      ? new OpenaiLlmOptions(_value.s2tLlmPostProcessingOpenaiOptions)
      : undefined;
    this.s2tLlmPostProcessingSystemPrompt =
      _value.s2tLlmPostProcessingSystemPrompt;
    this.s2tLlmPostProcessingEndingPrompt =
      _value.s2tLlmPostProcessingEndingPrompt;
    this.s2tLlmPostProcessingCasingOptions = _value.s2tLlmPostProcessingCasingOptions
      ? new S2tLlmPostProcessingSubTaskOptions(
          _value.s2tLlmPostProcessingCasingOptions
        )
      : undefined;
    this.s2tLlmPostProcessingPunctuationOptions = _value.s2tLlmPostProcessingPunctuationOptions
      ? new S2tLlmPostProcessingSubTaskOptions(
          _value.s2tLlmPostProcessingPunctuationOptions
        )
      : undefined;
    this.s2tLlmPostProcessingSpellingCorrectionOptions = _value.s2tLlmPostProcessingSpellingCorrectionOptions
      ? new S2tLlmPostProcessingSubTaskOptions(
          _value.s2tLlmPostProcessingSpellingCorrectionOptions
        )
      : undefined;
    this.s2tLlmPostProcessingSemanticCorrectionOptions = _value.s2tLlmPostProcessingSemanticCorrectionOptions
      ? new S2tLlmPostProcessingSubTaskOptions(
          _value.s2tLlmPostProcessingSemanticCorrectionOptions
        )
      : undefined;
    this.s2tLlmPostProcessingTranslationOptions = _value.s2tLlmPostProcessingTranslationOptions
      ? new S2tLlmPostProcessingTranslationOptions(
          _value.s2tLlmPostProcessingTranslationOptions
        )
      : undefined;
    this.s2tLlmPostProcessingInverseNormalizationOptions = _value.s2tLlmPostProcessingInverseNormalizationOptions
      ? new S2tLlmPostProcessingInverseNormalizationOptions(
          _value.s2tLlmPostProcessingInverseNormalizationOptions
        )
      : undefined;
    this.s2tLlmPostProcessingNormalizationOptions = _value.s2tLlmPostProcessingNormalizationOptions
      ? new S2tLlmPostProcessingNormalizationOptions(
          _value.s2tLlmPostProcessingNormalizationOptions
        )
      : undefined;
    this.s2tLlmPostProcessingSummarizationOptions = _value.s2tLlmPostProcessingSummarizationOptions
      ? new S2tLlmPostProcessingSummarizationOptions(
          _value.s2tLlmPostProcessingSummarizationOptions
        )
      : undefined;
    this.s2tLlmPostProcessingUserPromptOptions = _value.s2tLlmPostProcessingUserPromptOptions
      ? new S2tLlmPostProcessingSubTaskOptions(
          _value.s2tLlmPostProcessingUserPromptOptions
        )
      : undefined;
    S2tLlmPostProcessing.refineValues(this);
  }
  get s2tLlmPostProcessingOpenaiOptions(): OpenaiLlmOptions | undefined {
    return this._s2tLlmPostProcessingOpenaiOptions;
  }
  set s2tLlmPostProcessingOpenaiOptions(value: OpenaiLlmOptions | undefined) {
    this._s2tLlmPostProcessingOpenaiOptions = value;
  }
  get s2tLlmPostProcessingSystemPrompt(): string {
    return this._s2tLlmPostProcessingSystemPrompt;
  }
  set s2tLlmPostProcessingSystemPrompt(value: string) {
    this._s2tLlmPostProcessingSystemPrompt = value;
  }
  get s2tLlmPostProcessingEndingPrompt(): string {
    return this._s2tLlmPostProcessingEndingPrompt;
  }
  set s2tLlmPostProcessingEndingPrompt(value: string) {
    this._s2tLlmPostProcessingEndingPrompt = value;
  }
  get s2tLlmPostProcessingCasingOptions():
    | S2tLlmPostProcessingSubTaskOptions
    | undefined {
    return this._s2tLlmPostProcessingCasingOptions;
  }
  set s2tLlmPostProcessingCasingOptions(
    value: S2tLlmPostProcessingSubTaskOptions | undefined
  ) {
    this._s2tLlmPostProcessingCasingOptions = value;
  }
  get s2tLlmPostProcessingPunctuationOptions():
    | S2tLlmPostProcessingSubTaskOptions
    | undefined {
    return this._s2tLlmPostProcessingPunctuationOptions;
  }
  set s2tLlmPostProcessingPunctuationOptions(
    value: S2tLlmPostProcessingSubTaskOptions | undefined
  ) {
    this._s2tLlmPostProcessingPunctuationOptions = value;
  }
  get s2tLlmPostProcessingSpellingCorrectionOptions():
    | S2tLlmPostProcessingSubTaskOptions
    | undefined {
    return this._s2tLlmPostProcessingSpellingCorrectionOptions;
  }
  set s2tLlmPostProcessingSpellingCorrectionOptions(
    value: S2tLlmPostProcessingSubTaskOptions | undefined
  ) {
    this._s2tLlmPostProcessingSpellingCorrectionOptions = value;
  }
  get s2tLlmPostProcessingSemanticCorrectionOptions():
    | S2tLlmPostProcessingSubTaskOptions
    | undefined {
    return this._s2tLlmPostProcessingSemanticCorrectionOptions;
  }
  set s2tLlmPostProcessingSemanticCorrectionOptions(
    value: S2tLlmPostProcessingSubTaskOptions | undefined
  ) {
    this._s2tLlmPostProcessingSemanticCorrectionOptions = value;
  }
  get s2tLlmPostProcessingTranslationOptions():
    | S2tLlmPostProcessingTranslationOptions
    | undefined {
    return this._s2tLlmPostProcessingTranslationOptions;
  }
  set s2tLlmPostProcessingTranslationOptions(
    value: S2tLlmPostProcessingTranslationOptions | undefined
  ) {
    this._s2tLlmPostProcessingTranslationOptions = value;
  }
  get s2tLlmPostProcessingInverseNormalizationOptions():
    | S2tLlmPostProcessingInverseNormalizationOptions
    | undefined {
    return this._s2tLlmPostProcessingInverseNormalizationOptions;
  }
  set s2tLlmPostProcessingInverseNormalizationOptions(
    value: S2tLlmPostProcessingInverseNormalizationOptions | undefined
  ) {
    this._s2tLlmPostProcessingInverseNormalizationOptions = value;
  }
  get s2tLlmPostProcessingNormalizationOptions():
    | S2tLlmPostProcessingNormalizationOptions
    | undefined {
    return this._s2tLlmPostProcessingNormalizationOptions;
  }
  set s2tLlmPostProcessingNormalizationOptions(
    value: S2tLlmPostProcessingNormalizationOptions | undefined
  ) {
    this._s2tLlmPostProcessingNormalizationOptions = value;
  }
  get s2tLlmPostProcessingSummarizationOptions():
    | S2tLlmPostProcessingSummarizationOptions
    | undefined {
    return this._s2tLlmPostProcessingSummarizationOptions;
  }
  set s2tLlmPostProcessingSummarizationOptions(
    value: S2tLlmPostProcessingSummarizationOptions | undefined
  ) {
    this._s2tLlmPostProcessingSummarizationOptions = value;
  }
  get s2tLlmPostProcessingUserPromptOptions():
    | S2tLlmPostProcessingSubTaskOptions
    | undefined {
    return this._s2tLlmPostProcessingUserPromptOptions;
  }
  set s2tLlmPostProcessingUserPromptOptions(
    value: S2tLlmPostProcessingSubTaskOptions | undefined
  ) {
    this._s2tLlmPostProcessingUserPromptOptions = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tLlmPostProcessing.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tLlmPostProcessing.AsObject {
    return {
      s2tLlmPostProcessingOpenaiOptions: this.s2tLlmPostProcessingOpenaiOptions
        ? this.s2tLlmPostProcessingOpenaiOptions.toObject()
        : undefined,
      s2tLlmPostProcessingSystemPrompt: this.s2tLlmPostProcessingSystemPrompt,
      s2tLlmPostProcessingEndingPrompt: this.s2tLlmPostProcessingEndingPrompt,
      s2tLlmPostProcessingCasingOptions: this.s2tLlmPostProcessingCasingOptions
        ? this.s2tLlmPostProcessingCasingOptions.toObject()
        : undefined,
      s2tLlmPostProcessingPunctuationOptions: this
        .s2tLlmPostProcessingPunctuationOptions
        ? this.s2tLlmPostProcessingPunctuationOptions.toObject()
        : undefined,
      s2tLlmPostProcessingSpellingCorrectionOptions: this
        .s2tLlmPostProcessingSpellingCorrectionOptions
        ? this.s2tLlmPostProcessingSpellingCorrectionOptions.toObject()
        : undefined,
      s2tLlmPostProcessingSemanticCorrectionOptions: this
        .s2tLlmPostProcessingSemanticCorrectionOptions
        ? this.s2tLlmPostProcessingSemanticCorrectionOptions.toObject()
        : undefined,
      s2tLlmPostProcessingTranslationOptions: this
        .s2tLlmPostProcessingTranslationOptions
        ? this.s2tLlmPostProcessingTranslationOptions.toObject()
        : undefined,
      s2tLlmPostProcessingInverseNormalizationOptions: this
        .s2tLlmPostProcessingInverseNormalizationOptions
        ? this.s2tLlmPostProcessingInverseNormalizationOptions.toObject()
        : undefined,
      s2tLlmPostProcessingNormalizationOptions: this
        .s2tLlmPostProcessingNormalizationOptions
        ? this.s2tLlmPostProcessingNormalizationOptions.toObject()
        : undefined,
      s2tLlmPostProcessingSummarizationOptions: this
        .s2tLlmPostProcessingSummarizationOptions
        ? this.s2tLlmPostProcessingSummarizationOptions.toObject()
        : undefined,
      s2tLlmPostProcessingUserPromptOptions: this
        .s2tLlmPostProcessingUserPromptOptions
        ? this.s2tLlmPostProcessingUserPromptOptions.toObject()
        : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tLlmPostProcessing.AsProtobufJSON {
    return {
      s2tLlmPostProcessingOpenaiOptions: this.s2tLlmPostProcessingOpenaiOptions
        ? this.s2tLlmPostProcessingOpenaiOptions.toProtobufJSON(options)
        : null,
      s2tLlmPostProcessingSystemPrompt: this.s2tLlmPostProcessingSystemPrompt,
      s2tLlmPostProcessingEndingPrompt: this.s2tLlmPostProcessingEndingPrompt,
      s2tLlmPostProcessingCasingOptions: this.s2tLlmPostProcessingCasingOptions
        ? this.s2tLlmPostProcessingCasingOptions.toProtobufJSON(options)
        : null,
      s2tLlmPostProcessingPunctuationOptions: this
        .s2tLlmPostProcessingPunctuationOptions
        ? this.s2tLlmPostProcessingPunctuationOptions.toProtobufJSON(options)
        : null,
      s2tLlmPostProcessingSpellingCorrectionOptions: this
        .s2tLlmPostProcessingSpellingCorrectionOptions
        ? this.s2tLlmPostProcessingSpellingCorrectionOptions.toProtobufJSON(
            options
          )
        : null,
      s2tLlmPostProcessingSemanticCorrectionOptions: this
        .s2tLlmPostProcessingSemanticCorrectionOptions
        ? this.s2tLlmPostProcessingSemanticCorrectionOptions.toProtobufJSON(
            options
          )
        : null,
      s2tLlmPostProcessingTranslationOptions: this
        .s2tLlmPostProcessingTranslationOptions
        ? this.s2tLlmPostProcessingTranslationOptions.toProtobufJSON(options)
        : null,
      s2tLlmPostProcessingInverseNormalizationOptions: this
        .s2tLlmPostProcessingInverseNormalizationOptions
        ? this.s2tLlmPostProcessingInverseNormalizationOptions.toProtobufJSON(
            options
          )
        : null,
      s2tLlmPostProcessingNormalizationOptions: this
        .s2tLlmPostProcessingNormalizationOptions
        ? this.s2tLlmPostProcessingNormalizationOptions.toProtobufJSON(options)
        : null,
      s2tLlmPostProcessingSummarizationOptions: this
        .s2tLlmPostProcessingSummarizationOptions
        ? this.s2tLlmPostProcessingSummarizationOptions.toProtobufJSON(options)
        : null,
      s2tLlmPostProcessingUserPromptOptions: this
        .s2tLlmPostProcessingUserPromptOptions
        ? this.s2tLlmPostProcessingUserPromptOptions.toProtobufJSON(options)
        : null
    };
  }
}
export module S2tLlmPostProcessing {
  /**
   * Standard JavaScript object representation for S2tLlmPostProcessing
   */
  export interface AsObject {
    s2tLlmPostProcessingOpenaiOptions?: OpenaiLlmOptions.AsObject;
    s2tLlmPostProcessingSystemPrompt: string;
    s2tLlmPostProcessingEndingPrompt: string;
    s2tLlmPostProcessingCasingOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingPunctuationOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingSpellingCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingSemanticCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingTranslationOptions?: S2tLlmPostProcessingTranslationOptions.AsObject;
    s2tLlmPostProcessingInverseNormalizationOptions?: S2tLlmPostProcessingInverseNormalizationOptions.AsObject;
    s2tLlmPostProcessingNormalizationOptions?: S2tLlmPostProcessingNormalizationOptions.AsObject;
    s2tLlmPostProcessingSummarizationOptions?: S2tLlmPostProcessingSummarizationOptions.AsObject;
    s2tLlmPostProcessingUserPromptOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
  }

  /**
   * Protobuf JSON representation for S2tLlmPostProcessing
   */
  export interface AsProtobufJSON {
    s2tLlmPostProcessingOpenaiOptions: OpenaiLlmOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingSystemPrompt: string;
    s2tLlmPostProcessingEndingPrompt: string;
    s2tLlmPostProcessingCasingOptions: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingPunctuationOptions: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingSpellingCorrectionOptions: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingSemanticCorrectionOptions: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingTranslationOptions: S2tLlmPostProcessingTranslationOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingInverseNormalizationOptions: S2tLlmPostProcessingInverseNormalizationOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingNormalizationOptions: S2tLlmPostProcessingNormalizationOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingSummarizationOptions: S2tLlmPostProcessingSummarizationOptions.AsProtobufJSON | null;
    s2tLlmPostProcessingUserPromptOptions: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tLlmPostProcessingTranslationOptions
 */
export class S2tLlmPostProcessingTranslationOptions implements GrpcMessage {
  static id = 'ondewo.s2t.S2tLlmPostProcessingTranslationOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tLlmPostProcessingTranslationOptions();
    S2tLlmPostProcessingTranslationOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tLlmPostProcessingTranslationOptions) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tLlmPostProcessingTranslationOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readBool();
          break;
        case 2:
          _instance.language = _reader.readString();
          break;
        case 3:
          _instance.prompt = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tLlmPostProcessingTranslationOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tLlmPostProcessingTranslationOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.active !== undefined && _instance.active !== null) {
      _writer.writeBool(1, _instance.active);
    }
    if (_instance.language !== undefined && _instance.language !== null) {
      _writer.writeString(2, _instance.language);
    }
    if (_instance.prompt !== undefined && _instance.prompt !== null) {
      _writer.writeString(3, _instance.prompt);
    }
  }

  private _active: boolean;
  private _language: string;
  private _prompt: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tLlmPostProcessingTranslationOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tLlmPostProcessingTranslationOptions.AsObject>
  ) {
    _value = _value || {};
    this.active = _value.active;
    this.language = _value.language;
    this.prompt = _value.prompt;
    S2tLlmPostProcessingTranslationOptions.refineValues(this);
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }
  get prompt(): string {
    return this._prompt;
  }
  set prompt(value: string) {
    this._prompt = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tLlmPostProcessingTranslationOptions.serializeBinaryToWriter(
      this,
      writer
    );
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tLlmPostProcessingTranslationOptions.AsObject {
    return {
      active: this.active,
      language: this.language,
      prompt: this.prompt
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tLlmPostProcessingTranslationOptions.AsProtobufJSON {
    return {
      active: this.active,
      language: this.language,
      prompt: this.prompt
    };
  }
}
export module S2tLlmPostProcessingTranslationOptions {
  /**
   * Standard JavaScript object representation for S2tLlmPostProcessingTranslationOptions
   */
  export interface AsObject {
    active: boolean;
    language: string;
    prompt: string;
  }

  /**
   * Protobuf JSON representation for S2tLlmPostProcessingTranslationOptions
   */
  export interface AsProtobufJSON {
    active: boolean;
    language: string;
    prompt: string;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions
 */
export class S2tLlmPostProcessingInverseNormalizationOptions
  implements GrpcMessage {
  static id = 'ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tLlmPostProcessingInverseNormalizationOptions();
    S2tLlmPostProcessingInverseNormalizationOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(
    _instance: S2tLlmPostProcessingInverseNormalizationOptions
  ) {
    _instance.email = _instance.email || undefined;
    _instance.phoneNumber = _instance.phoneNumber || undefined;
    _instance.dateAndTime = _instance.dateAndTime || undefined;
    _instance.creditCardNumber = _instance.creditCardNumber || undefined;
    _instance.socialSecurityNumber =
      _instance.socialSecurityNumber || undefined;
    _instance.timeZone = _instance.timeZone || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tLlmPostProcessingInverseNormalizationOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readBool();
          break;
        case 2:
          _instance.email = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.email,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 3:
          _instance.phoneNumber = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.phoneNumber,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.dateAndTime = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.dateAndTime,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 5:
          _instance.creditCardNumber = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.creditCardNumber,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.socialSecurityNumber = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.socialSecurityNumber,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 7:
          _instance.timeZone = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.timeZone,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    S2tLlmPostProcessingInverseNormalizationOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tLlmPostProcessingInverseNormalizationOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.active !== undefined && _instance.active !== null) {
      _writer.writeBool(1, _instance.active);
    }
    if (_instance.email) {
      _writer.writeMessage(
        2,
        _instance.email as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.phoneNumber) {
      _writer.writeMessage(
        3,
        _instance.phoneNumber as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.dateAndTime) {
      _writer.writeMessage(
        4,
        _instance.dateAndTime as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.creditCardNumber) {
      _writer.writeMessage(
        5,
        _instance.creditCardNumber as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.socialSecurityNumber) {
      _writer.writeMessage(
        6,
        _instance.socialSecurityNumber as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.timeZone) {
      _writer.writeMessage(
        7,
        _instance.timeZone as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
  }

  private _active: boolean;
  private _email?: S2tLlmPostProcessingSubTaskOptions;
  private _phoneNumber?: S2tLlmPostProcessingSubTaskOptions;
  private _dateAndTime?: S2tLlmPostProcessingSubTaskOptions;
  private _creditCardNumber?: S2tLlmPostProcessingSubTaskOptions;
  private _socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions;
  private _timeZone?: S2tLlmPostProcessingSubTaskOptions;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tLlmPostProcessingInverseNormalizationOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<
      S2tLlmPostProcessingInverseNormalizationOptions.AsObject
    >
  ) {
    _value = _value || {};
    this.active = _value.active;
    this.email = _value.email
      ? new S2tLlmPostProcessingSubTaskOptions(_value.email)
      : undefined;
    this.phoneNumber = _value.phoneNumber
      ? new S2tLlmPostProcessingSubTaskOptions(_value.phoneNumber)
      : undefined;
    this.dateAndTime = _value.dateAndTime
      ? new S2tLlmPostProcessingSubTaskOptions(_value.dateAndTime)
      : undefined;
    this.creditCardNumber = _value.creditCardNumber
      ? new S2tLlmPostProcessingSubTaskOptions(_value.creditCardNumber)
      : undefined;
    this.socialSecurityNumber = _value.socialSecurityNumber
      ? new S2tLlmPostProcessingSubTaskOptions(_value.socialSecurityNumber)
      : undefined;
    this.timeZone = _value.timeZone
      ? new S2tLlmPostProcessingSubTaskOptions(_value.timeZone)
      : undefined;
    S2tLlmPostProcessingInverseNormalizationOptions.refineValues(this);
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get email(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._email;
  }
  set email(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._email = value;
  }
  get phoneNumber(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._phoneNumber;
  }
  set phoneNumber(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._phoneNumber = value;
  }
  get dateAndTime(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._dateAndTime;
  }
  set dateAndTime(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._dateAndTime = value;
  }
  get creditCardNumber(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._creditCardNumber;
  }
  set creditCardNumber(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._creditCardNumber = value;
  }
  get socialSecurityNumber(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._socialSecurityNumber;
  }
  set socialSecurityNumber(
    value: S2tLlmPostProcessingSubTaskOptions | undefined
  ) {
    this._socialSecurityNumber = value;
  }
  get timeZone(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._timeZone;
  }
  set timeZone(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._timeZone = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tLlmPostProcessingInverseNormalizationOptions.serializeBinaryToWriter(
      this,
      writer
    );
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tLlmPostProcessingInverseNormalizationOptions.AsObject {
    return {
      active: this.active,
      email: this.email ? this.email.toObject() : undefined,
      phoneNumber: this.phoneNumber ? this.phoneNumber.toObject() : undefined,
      dateAndTime: this.dateAndTime ? this.dateAndTime.toObject() : undefined,
      creditCardNumber: this.creditCardNumber
        ? this.creditCardNumber.toObject()
        : undefined,
      socialSecurityNumber: this.socialSecurityNumber
        ? this.socialSecurityNumber.toObject()
        : undefined,
      timeZone: this.timeZone ? this.timeZone.toObject() : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tLlmPostProcessingInverseNormalizationOptions.AsProtobufJSON {
    return {
      active: this.active,
      email: this.email ? this.email.toProtobufJSON(options) : null,
      phoneNumber: this.phoneNumber
        ? this.phoneNumber.toProtobufJSON(options)
        : null,
      dateAndTime: this.dateAndTime
        ? this.dateAndTime.toProtobufJSON(options)
        : null,
      creditCardNumber: this.creditCardNumber
        ? this.creditCardNumber.toProtobufJSON(options)
        : null,
      socialSecurityNumber: this.socialSecurityNumber
        ? this.socialSecurityNumber.toProtobufJSON(options)
        : null,
      timeZone: this.timeZone ? this.timeZone.toProtobufJSON(options) : null
    };
  }
}
export module S2tLlmPostProcessingInverseNormalizationOptions {
  /**
   * Standard JavaScript object representation for S2tLlmPostProcessingInverseNormalizationOptions
   */
  export interface AsObject {
    active: boolean;
    email?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    phoneNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    dateAndTime?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    creditCardNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    timeZone?: S2tLlmPostProcessingSubTaskOptions.AsObject;
  }

  /**
   * Protobuf JSON representation for S2tLlmPostProcessingInverseNormalizationOptions
   */
  export interface AsProtobufJSON {
    active: boolean;
    email: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    phoneNumber: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    dateAndTime: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    creditCardNumber: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    socialSecurityNumber: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    timeZone: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tLlmPostProcessingNormalizationOptions
 */
export class S2tLlmPostProcessingNormalizationOptions implements GrpcMessage {
  static id = 'ondewo.s2t.S2tLlmPostProcessingNormalizationOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tLlmPostProcessingNormalizationOptions();
    S2tLlmPostProcessingNormalizationOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tLlmPostProcessingNormalizationOptions) {
    _instance.email = _instance.email || undefined;
    _instance.phoneNumber = _instance.phoneNumber || undefined;
    _instance.dateAndTime = _instance.dateAndTime || undefined;
    _instance.creditCardNumber = _instance.creditCardNumber || undefined;
    _instance.socialSecurityNumber =
      _instance.socialSecurityNumber || undefined;
    _instance.timeZone = _instance.timeZone || undefined;
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tLlmPostProcessingNormalizationOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readBool();
          break;
        case 2:
          _instance.email = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.email,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 3:
          _instance.phoneNumber = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.phoneNumber,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 4:
          _instance.dateAndTime = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.dateAndTime,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 5:
          _instance.creditCardNumber = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.creditCardNumber,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 6:
          _instance.socialSecurityNumber = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.socialSecurityNumber,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        case 7:
          _instance.timeZone = new S2tLlmPostProcessingSubTaskOptions();
          _reader.readMessage(
            _instance.timeZone,
            S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader
          );
          break;
        default:
          _reader.skipField();
      }
    }

    S2tLlmPostProcessingNormalizationOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tLlmPostProcessingNormalizationOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.active !== undefined && _instance.active !== null) {
      _writer.writeBool(1, _instance.active);
    }
    if (_instance.email) {
      _writer.writeMessage(
        2,
        _instance.email as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.phoneNumber) {
      _writer.writeMessage(
        3,
        _instance.phoneNumber as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.dateAndTime) {
      _writer.writeMessage(
        4,
        _instance.dateAndTime as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.creditCardNumber) {
      _writer.writeMessage(
        5,
        _instance.creditCardNumber as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.socialSecurityNumber) {
      _writer.writeMessage(
        6,
        _instance.socialSecurityNumber as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
    if (_instance.timeZone) {
      _writer.writeMessage(
        7,
        _instance.timeZone as any,
        S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
      );
    }
  }

  private _active: boolean;
  private _email?: S2tLlmPostProcessingSubTaskOptions;
  private _phoneNumber?: S2tLlmPostProcessingSubTaskOptions;
  private _dateAndTime?: S2tLlmPostProcessingSubTaskOptions;
  private _creditCardNumber?: S2tLlmPostProcessingSubTaskOptions;
  private _socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions;
  private _timeZone?: S2tLlmPostProcessingSubTaskOptions;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tLlmPostProcessingNormalizationOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tLlmPostProcessingNormalizationOptions.AsObject>
  ) {
    _value = _value || {};
    this.active = _value.active;
    this.email = _value.email
      ? new S2tLlmPostProcessingSubTaskOptions(_value.email)
      : undefined;
    this.phoneNumber = _value.phoneNumber
      ? new S2tLlmPostProcessingSubTaskOptions(_value.phoneNumber)
      : undefined;
    this.dateAndTime = _value.dateAndTime
      ? new S2tLlmPostProcessingSubTaskOptions(_value.dateAndTime)
      : undefined;
    this.creditCardNumber = _value.creditCardNumber
      ? new S2tLlmPostProcessingSubTaskOptions(_value.creditCardNumber)
      : undefined;
    this.socialSecurityNumber = _value.socialSecurityNumber
      ? new S2tLlmPostProcessingSubTaskOptions(_value.socialSecurityNumber)
      : undefined;
    this.timeZone = _value.timeZone
      ? new S2tLlmPostProcessingSubTaskOptions(_value.timeZone)
      : undefined;
    S2tLlmPostProcessingNormalizationOptions.refineValues(this);
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get email(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._email;
  }
  set email(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._email = value;
  }
  get phoneNumber(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._phoneNumber;
  }
  set phoneNumber(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._phoneNumber = value;
  }
  get dateAndTime(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._dateAndTime;
  }
  set dateAndTime(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._dateAndTime = value;
  }
  get creditCardNumber(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._creditCardNumber;
  }
  set creditCardNumber(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._creditCardNumber = value;
  }
  get socialSecurityNumber(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._socialSecurityNumber;
  }
  set socialSecurityNumber(
    value: S2tLlmPostProcessingSubTaskOptions | undefined
  ) {
    this._socialSecurityNumber = value;
  }
  get timeZone(): S2tLlmPostProcessingSubTaskOptions | undefined {
    return this._timeZone;
  }
  set timeZone(value: S2tLlmPostProcessingSubTaskOptions | undefined) {
    this._timeZone = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tLlmPostProcessingNormalizationOptions.serializeBinaryToWriter(
      this,
      writer
    );
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tLlmPostProcessingNormalizationOptions.AsObject {
    return {
      active: this.active,
      email: this.email ? this.email.toObject() : undefined,
      phoneNumber: this.phoneNumber ? this.phoneNumber.toObject() : undefined,
      dateAndTime: this.dateAndTime ? this.dateAndTime.toObject() : undefined,
      creditCardNumber: this.creditCardNumber
        ? this.creditCardNumber.toObject()
        : undefined,
      socialSecurityNumber: this.socialSecurityNumber
        ? this.socialSecurityNumber.toObject()
        : undefined,
      timeZone: this.timeZone ? this.timeZone.toObject() : undefined
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tLlmPostProcessingNormalizationOptions.AsProtobufJSON {
    return {
      active: this.active,
      email: this.email ? this.email.toProtobufJSON(options) : null,
      phoneNumber: this.phoneNumber
        ? this.phoneNumber.toProtobufJSON(options)
        : null,
      dateAndTime: this.dateAndTime
        ? this.dateAndTime.toProtobufJSON(options)
        : null,
      creditCardNumber: this.creditCardNumber
        ? this.creditCardNumber.toProtobufJSON(options)
        : null,
      socialSecurityNumber: this.socialSecurityNumber
        ? this.socialSecurityNumber.toProtobufJSON(options)
        : null,
      timeZone: this.timeZone ? this.timeZone.toProtobufJSON(options) : null
    };
  }
}
export module S2tLlmPostProcessingNormalizationOptions {
  /**
   * Standard JavaScript object representation for S2tLlmPostProcessingNormalizationOptions
   */
  export interface AsObject {
    active: boolean;
    email?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    phoneNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    dateAndTime?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    creditCardNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    timeZone?: S2tLlmPostProcessingSubTaskOptions.AsObject;
  }

  /**
   * Protobuf JSON representation for S2tLlmPostProcessingNormalizationOptions
   */
  export interface AsProtobufJSON {
    active: boolean;
    email: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    phoneNumber: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    dateAndTime: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    creditCardNumber: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    socialSecurityNumber: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
    timeZone: S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON | null;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tLlmPostProcessingSummarizationOptions
 */
export class S2tLlmPostProcessingSummarizationOptions implements GrpcMessage {
  static id = 'ondewo.s2t.S2tLlmPostProcessingSummarizationOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tLlmPostProcessingSummarizationOptions();
    S2tLlmPostProcessingSummarizationOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tLlmPostProcessingSummarizationOptions) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tLlmPostProcessingSummarizationOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readBool();
          break;
        case 2:
          _instance.prompt = _reader.readString();
          break;
        case 3:
          _instance.minChars = _reader.readInt32();
          break;
        case 4:
          _instance.maxChars = _reader.readInt32();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tLlmPostProcessingSummarizationOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tLlmPostProcessingSummarizationOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.active !== undefined && _instance.active !== null) {
      _writer.writeBool(1, _instance.active);
    }
    if (_instance.prompt !== undefined && _instance.prompt !== null) {
      _writer.writeString(2, _instance.prompt);
    }
    if (_instance.minChars !== undefined && _instance.minChars !== null) {
      _writer.writeInt32(3, _instance.minChars);
    }
    if (_instance.maxChars !== undefined && _instance.maxChars !== null) {
      _writer.writeInt32(4, _instance.maxChars);
    }
  }

  private _active: boolean;
  private _prompt: string;
  private _minChars: number;
  private _maxChars: number;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tLlmPostProcessingSummarizationOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tLlmPostProcessingSummarizationOptions.AsObject>
  ) {
    _value = _value || {};
    this.active = _value.active;
    this.prompt = _value.prompt;
    this.minChars = _value.minChars;
    this.maxChars = _value.maxChars;
    S2tLlmPostProcessingSummarizationOptions.refineValues(this);
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get prompt(): string {
    return this._prompt;
  }
  set prompt(value: string) {
    this._prompt = value;
  }
  get minChars(): number {
    return this._minChars;
  }
  set minChars(value: number) {
    this._minChars = value;
  }
  get maxChars(): number {
    return this._maxChars;
  }
  set maxChars(value: number) {
    this._maxChars = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tLlmPostProcessingSummarizationOptions.serializeBinaryToWriter(
      this,
      writer
    );
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tLlmPostProcessingSummarizationOptions.AsObject {
    return {
      active: this.active,
      prompt: this.prompt,
      minChars: this.minChars,
      maxChars: this.maxChars
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tLlmPostProcessingSummarizationOptions.AsProtobufJSON {
    return {
      active: this.active,
      prompt: this.prompt,
      minChars: this.minChars,
      maxChars: this.maxChars
    };
  }
}
export module S2tLlmPostProcessingSummarizationOptions {
  /**
   * Standard JavaScript object representation for S2tLlmPostProcessingSummarizationOptions
   */
  export interface AsObject {
    active: boolean;
    prompt: string;
    minChars: number;
    maxChars: number;
  }

  /**
   * Protobuf JSON representation for S2tLlmPostProcessingSummarizationOptions
   */
  export interface AsProtobufJSON {
    active: boolean;
    prompt: string;
    minChars: number;
    maxChars: number;
  }
}

/**
 * Message implementation for ondewo.s2t.S2tLlmPostProcessingSubTaskOptions
 */
export class S2tLlmPostProcessingSubTaskOptions implements GrpcMessage {
  static id = 'ondewo.s2t.S2tLlmPostProcessingSubTaskOptions';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new S2tLlmPostProcessingSubTaskOptions();
    S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: S2tLlmPostProcessingSubTaskOptions) {
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: S2tLlmPostProcessingSubTaskOptions,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.active = _reader.readBool();
          break;
        case 2:
          _instance.prompt = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    S2tLlmPostProcessingSubTaskOptions.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: S2tLlmPostProcessingSubTaskOptions,
    _writer: BinaryWriter
  ) {
    if (_instance.active !== undefined && _instance.active !== null) {
      _writer.writeBool(1, _instance.active);
    }
    if (_instance.prompt !== undefined && _instance.prompt !== null) {
      _writer.writeString(2, _instance.prompt);
    }
  }

  private _active: boolean;
  private _prompt: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of S2tLlmPostProcessingSubTaskOptions to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<S2tLlmPostProcessingSubTaskOptions.AsObject>
  ) {
    _value = _value || {};
    this.active = _value.active;
    this.prompt = _value.prompt;
    S2tLlmPostProcessingSubTaskOptions.refineValues(this);
  }
  get active(): boolean {
    return this._active;
  }
  set active(value: boolean) {
    this._active = value;
  }
  get prompt(): string {
    return this._prompt;
  }
  set prompt(value: string) {
    this._prompt = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): S2tLlmPostProcessingSubTaskOptions.AsObject {
    return {
      active: this.active,
      prompt: this.prompt
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): S2tLlmPostProcessingSubTaskOptions.AsProtobufJSON {
    return {
      active: this.active,
      prompt: this.prompt
    };
  }
}
export module S2tLlmPostProcessingSubTaskOptions {
  /**
   * Standard JavaScript object representation for S2tLlmPostProcessingSubTaskOptions
   */
  export interface AsObject {
    active: boolean;
    prompt: string;
  }

  /**
   * Protobuf JSON representation for S2tLlmPostProcessingSubTaskOptions
   */
  export interface AsProtobufJSON {
    active: boolean;
    prompt: string;
  }
}

/**
 * Message implementation for ondewo.s2t.Logging
 */
export class Logging implements GrpcMessage {
  static id = 'ondewo.s2t.Logging';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new Logging();
    Logging.deserializeBinaryFromReader(instance, new BinaryReader(bytes));
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: Logging) {
    _instance.type = _instance.type || '';
    _instance.path = _instance.path || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: Logging,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.type = _reader.readString();
          break;
        case 2:
          _instance.path = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    Logging.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(_instance: Logging, _writer: BinaryWriter) {
    if (_instance.type) {
      _writer.writeString(1, _instance.type);
    }
    if (_instance.path) {
      _writer.writeString(2, _instance.path);
    }
  }

  private _type: string;
  private _path: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of Logging to deeply clone from
   */
  constructor(_value?: RecursivePartial<Logging.AsObject>) {
    _value = _value || {};
    this.type = _value.type;
    this.path = _value.path;
    Logging.refineValues(this);
  }
  get type(): string {
    return this._type;
  }
  set type(value: string) {
    this._type = value;
  }
  get path(): string {
    return this._path;
  }
  set path(value: string) {
    this._path = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    Logging.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): Logging.AsObject {
    return {
      type: this.type,
      path: this.path
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): Logging.AsProtobufJSON {
    return {
      type: this.type,
      path: this.path
    };
  }
}
export module Logging {
  /**
   * Standard JavaScript object representation for Logging
   */
  export interface AsObject {
    type: string;
    path: string;
  }

  /**
   * Protobuf JSON representation for Logging
   */
  export interface AsProtobufJSON {
    type: string;
    path: string;
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tLanguageModelsRequest
 */
export class ListS2tLanguageModelsRequest implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tLanguageModelsRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tLanguageModelsRequest();
    ListS2tLanguageModelsRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tLanguageModelsRequest) {
    _instance.ids = _instance.ids || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tLanguageModelsRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.ids = _instance.ids || []).push(_reader.readString());
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tLanguageModelsRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tLanguageModelsRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.ids && _instance.ids.length) {
      _writer.writeRepeatedString(1, _instance.ids);
    }
  }

  private _ids: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tLanguageModelsRequest to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<ListS2tLanguageModelsRequest.AsObject>
  ) {
    _value = _value || {};
    this.ids = (_value.ids || []).slice();
    ListS2tLanguageModelsRequest.refineValues(this);
  }
  get ids(): string[] {
    return this._ids;
  }
  set ids(value: string[]) {
    this._ids = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tLanguageModelsRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tLanguageModelsRequest.AsObject {
    return {
      ids: (this.ids || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tLanguageModelsRequest.AsProtobufJSON {
    return {
      ids: (this.ids || []).slice()
    };
  }
}
export module ListS2tLanguageModelsRequest {
  /**
   * Standard JavaScript object representation for ListS2tLanguageModelsRequest
   */
  export interface AsObject {
    ids: string[];
  }

  /**
   * Protobuf JSON representation for ListS2tLanguageModelsRequest
   */
  export interface AsProtobufJSON {
    ids: string[];
  }
}

/**
 * Message implementation for ondewo.s2t.LanguageModelPipelineId
 */
export class LanguageModelPipelineId implements GrpcMessage {
  static id = 'ondewo.s2t.LanguageModelPipelineId';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new LanguageModelPipelineId();
    LanguageModelPipelineId.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: LanguageModelPipelineId) {
    _instance.pipelineId = _instance.pipelineId || '';
    _instance.modelNames = _instance.modelNames || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: LanguageModelPipelineId,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.pipelineId = _reader.readString();
          break;
        case 2:
          (_instance.modelNames = _instance.modelNames || []).push(
            _reader.readString()
          );
          break;
        default:
          _reader.skipField();
      }
    }

    LanguageModelPipelineId.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: LanguageModelPipelineId,
    _writer: BinaryWriter
  ) {
    if (_instance.pipelineId) {
      _writer.writeString(1, _instance.pipelineId);
    }
    if (_instance.modelNames && _instance.modelNames.length) {
      _writer.writeRepeatedString(2, _instance.modelNames);
    }
  }

  private _pipelineId: string;
  private _modelNames: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of LanguageModelPipelineId to deeply clone from
   */
  constructor(_value?: RecursivePartial<LanguageModelPipelineId.AsObject>) {
    _value = _value || {};
    this.pipelineId = _value.pipelineId;
    this.modelNames = (_value.modelNames || []).slice();
    LanguageModelPipelineId.refineValues(this);
  }
  get pipelineId(): string {
    return this._pipelineId;
  }
  set pipelineId(value: string) {
    this._pipelineId = value;
  }
  get modelNames(): string[] {
    return this._modelNames;
  }
  set modelNames(value: string[]) {
    this._modelNames = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    LanguageModelPipelineId.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): LanguageModelPipelineId.AsObject {
    return {
      pipelineId: this.pipelineId,
      modelNames: (this.modelNames || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): LanguageModelPipelineId.AsProtobufJSON {
    return {
      pipelineId: this.pipelineId,
      modelNames: (this.modelNames || []).slice()
    };
  }
}
export module LanguageModelPipelineId {
  /**
   * Standard JavaScript object representation for LanguageModelPipelineId
   */
  export interface AsObject {
    pipelineId: string;
    modelNames: string[];
  }

  /**
   * Protobuf JSON representation for LanguageModelPipelineId
   */
  export interface AsProtobufJSON {
    pipelineId: string;
    modelNames: string[];
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tLanguageModelsResponse
 */
export class ListS2tLanguageModelsResponse implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tLanguageModelsResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tLanguageModelsResponse();
    ListS2tLanguageModelsResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tLanguageModelsResponse) {
    _instance.lmPipelineIds = _instance.lmPipelineIds || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tLanguageModelsResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          const messageInitializer1 = new LanguageModelPipelineId();
          _reader.readMessage(
            messageInitializer1,
            LanguageModelPipelineId.deserializeBinaryFromReader
          );
          (_instance.lmPipelineIds = _instance.lmPipelineIds || []).push(
            messageInitializer1
          );
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tLanguageModelsResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tLanguageModelsResponse,
    _writer: BinaryWriter
  ) {
    if (_instance.lmPipelineIds && _instance.lmPipelineIds.length) {
      _writer.writeRepeatedMessage(
        1,
        _instance.lmPipelineIds as any,
        LanguageModelPipelineId.serializeBinaryToWriter
      );
    }
  }

  private _lmPipelineIds?: LanguageModelPipelineId[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tLanguageModelsResponse to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<ListS2tLanguageModelsResponse.AsObject>
  ) {
    _value = _value || {};
    this.lmPipelineIds = (_value.lmPipelineIds || []).map(
      m => new LanguageModelPipelineId(m)
    );
    ListS2tLanguageModelsResponse.refineValues(this);
  }
  get lmPipelineIds(): LanguageModelPipelineId[] | undefined {
    return this._lmPipelineIds;
  }
  set lmPipelineIds(value: LanguageModelPipelineId[] | undefined) {
    this._lmPipelineIds = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tLanguageModelsResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tLanguageModelsResponse.AsObject {
    return {
      lmPipelineIds: (this.lmPipelineIds || []).map(m => m.toObject())
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tLanguageModelsResponse.AsProtobufJSON {
    return {
      lmPipelineIds: (this.lmPipelineIds || []).map(m =>
        m.toProtobufJSON(options)
      )
    };
  }
}
export module ListS2tLanguageModelsResponse {
  /**
   * Standard JavaScript object representation for ListS2tLanguageModelsResponse
   */
  export interface AsObject {
    lmPipelineIds?: LanguageModelPipelineId.AsObject[];
  }

  /**
   * Protobuf JSON representation for ListS2tLanguageModelsResponse
   */
  export interface AsProtobufJSON {
    lmPipelineIds: LanguageModelPipelineId.AsProtobufJSON[] | null;
  }
}

/**
 * Message implementation for ondewo.s2t.CreateUserLanguageModelRequest
 */
export class CreateUserLanguageModelRequest implements GrpcMessage {
  static id = 'ondewo.s2t.CreateUserLanguageModelRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new CreateUserLanguageModelRequest();
    CreateUserLanguageModelRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: CreateUserLanguageModelRequest) {
    _instance.languageModelName = _instance.languageModelName || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: CreateUserLanguageModelRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.languageModelName = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    CreateUserLanguageModelRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: CreateUserLanguageModelRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.languageModelName) {
      _writer.writeString(1, _instance.languageModelName);
    }
  }

  private _languageModelName: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of CreateUserLanguageModelRequest to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<CreateUserLanguageModelRequest.AsObject>
  ) {
    _value = _value || {};
    this.languageModelName = _value.languageModelName;
    CreateUserLanguageModelRequest.refineValues(this);
  }
  get languageModelName(): string {
    return this._languageModelName;
  }
  set languageModelName(value: string) {
    this._languageModelName = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    CreateUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): CreateUserLanguageModelRequest.AsObject {
    return {
      languageModelName: this.languageModelName
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): CreateUserLanguageModelRequest.AsProtobufJSON {
    return {
      languageModelName: this.languageModelName
    };
  }
}
export module CreateUserLanguageModelRequest {
  /**
   * Standard JavaScript object representation for CreateUserLanguageModelRequest
   */
  export interface AsObject {
    languageModelName: string;
  }

  /**
   * Protobuf JSON representation for CreateUserLanguageModelRequest
   */
  export interface AsProtobufJSON {
    languageModelName: string;
  }
}

/**
 * Message implementation for ondewo.s2t.DeleteUserLanguageModelRequest
 */
export class DeleteUserLanguageModelRequest implements GrpcMessage {
  static id = 'ondewo.s2t.DeleteUserLanguageModelRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new DeleteUserLanguageModelRequest();
    DeleteUserLanguageModelRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: DeleteUserLanguageModelRequest) {
    _instance.languageModelName = _instance.languageModelName || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: DeleteUserLanguageModelRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.languageModelName = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    DeleteUserLanguageModelRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: DeleteUserLanguageModelRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.languageModelName) {
      _writer.writeString(1, _instance.languageModelName);
    }
  }

  private _languageModelName: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of DeleteUserLanguageModelRequest to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<DeleteUserLanguageModelRequest.AsObject>
  ) {
    _value = _value || {};
    this.languageModelName = _value.languageModelName;
    DeleteUserLanguageModelRequest.refineValues(this);
  }
  get languageModelName(): string {
    return this._languageModelName;
  }
  set languageModelName(value: string) {
    this._languageModelName = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    DeleteUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): DeleteUserLanguageModelRequest.AsObject {
    return {
      languageModelName: this.languageModelName
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): DeleteUserLanguageModelRequest.AsProtobufJSON {
    return {
      languageModelName: this.languageModelName
    };
  }
}
export module DeleteUserLanguageModelRequest {
  /**
   * Standard JavaScript object representation for DeleteUserLanguageModelRequest
   */
  export interface AsObject {
    languageModelName: string;
  }

  /**
   * Protobuf JSON representation for DeleteUserLanguageModelRequest
   */
  export interface AsProtobufJSON {
    languageModelName: string;
  }
}

/**
 * Message implementation for ondewo.s2t.AddDataToUserLanguageModelRequest
 */
export class AddDataToUserLanguageModelRequest implements GrpcMessage {
  static id = 'ondewo.s2t.AddDataToUserLanguageModelRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new AddDataToUserLanguageModelRequest();
    AddDataToUserLanguageModelRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: AddDataToUserLanguageModelRequest) {
    _instance.languageModelName = _instance.languageModelName || '';
    _instance.zippedData = _instance.zippedData || new Uint8Array();
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: AddDataToUserLanguageModelRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.languageModelName = _reader.readString();
          break;
        case 2:
          _instance.zippedData = _reader.readBytes();
          break;
        default:
          _reader.skipField();
      }
    }

    AddDataToUserLanguageModelRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: AddDataToUserLanguageModelRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.languageModelName) {
      _writer.writeString(1, _instance.languageModelName);
    }
    if (_instance.zippedData && _instance.zippedData.length) {
      _writer.writeBytes(2, _instance.zippedData);
    }
  }

  private _languageModelName: string;
  private _zippedData: Uint8Array;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of AddDataToUserLanguageModelRequest to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<AddDataToUserLanguageModelRequest.AsObject>
  ) {
    _value = _value || {};
    this.languageModelName = _value.languageModelName;
    this.zippedData = _value.zippedData;
    AddDataToUserLanguageModelRequest.refineValues(this);
  }
  get languageModelName(): string {
    return this._languageModelName;
  }
  set languageModelName(value: string) {
    this._languageModelName = value;
  }
  get zippedData(): Uint8Array {
    return this._zippedData;
  }
  set zippedData(value: Uint8Array) {
    this._zippedData = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    AddDataToUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): AddDataToUserLanguageModelRequest.AsObject {
    return {
      languageModelName: this.languageModelName,
      zippedData: this.zippedData
        ? this.zippedData.subarray(0)
        : new Uint8Array()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): AddDataToUserLanguageModelRequest.AsProtobufJSON {
    return {
      languageModelName: this.languageModelName,
      zippedData: this.zippedData ? uint8ArrayToBase64(this.zippedData) : ''
    };
  }
}
export module AddDataToUserLanguageModelRequest {
  /**
   * Standard JavaScript object representation for AddDataToUserLanguageModelRequest
   */
  export interface AsObject {
    languageModelName: string;
    zippedData: Uint8Array;
  }

  /**
   * Protobuf JSON representation for AddDataToUserLanguageModelRequest
   */
  export interface AsProtobufJSON {
    languageModelName: string;
    zippedData: string;
  }
}

/**
 * Message implementation for ondewo.s2t.TrainUserLanguageModelRequest
 */
export class TrainUserLanguageModelRequest implements GrpcMessage {
  static id = 'ondewo.s2t.TrainUserLanguageModelRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new TrainUserLanguageModelRequest();
    TrainUserLanguageModelRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: TrainUserLanguageModelRequest) {
    _instance.languageModelName = _instance.languageModelName || '';
    _instance.order = _instance.order || '0';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: TrainUserLanguageModelRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.languageModelName = _reader.readString();
          break;
        case 2:
          _instance.order = _reader.readInt64String();
          break;
        default:
          _reader.skipField();
      }
    }

    TrainUserLanguageModelRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: TrainUserLanguageModelRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.languageModelName) {
      _writer.writeString(1, _instance.languageModelName);
    }
    if (_instance.order) {
      _writer.writeInt64String(2, _instance.order);
    }
  }

  private _languageModelName: string;
  private _order: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of TrainUserLanguageModelRequest to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<TrainUserLanguageModelRequest.AsObject>
  ) {
    _value = _value || {};
    this.languageModelName = _value.languageModelName;
    this.order = _value.order;
    TrainUserLanguageModelRequest.refineValues(this);
  }
  get languageModelName(): string {
    return this._languageModelName;
  }
  set languageModelName(value: string) {
    this._languageModelName = value;
  }
  get order(): string {
    return this._order;
  }
  set order(value: string) {
    this._order = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    TrainUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): TrainUserLanguageModelRequest.AsObject {
    return {
      languageModelName: this.languageModelName,
      order: this.order
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): TrainUserLanguageModelRequest.AsProtobufJSON {
    return {
      languageModelName: this.languageModelName,
      order: this.order
    };
  }
}
export module TrainUserLanguageModelRequest {
  /**
   * Standard JavaScript object representation for TrainUserLanguageModelRequest
   */
  export interface AsObject {
    languageModelName: string;
    order: string;
  }

  /**
   * Protobuf JSON representation for TrainUserLanguageModelRequest
   */
  export interface AsProtobufJSON {
    languageModelName: string;
    order: string;
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tNormalizationPipelinesRequest
 */
export class ListS2tNormalizationPipelinesRequest implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tNormalizationPipelinesRequest';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tNormalizationPipelinesRequest();
    ListS2tNormalizationPipelinesRequest.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tNormalizationPipelinesRequest) {
    _instance.language = _instance.language || '';
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tNormalizationPipelinesRequest,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          _instance.language = _reader.readString();
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tNormalizationPipelinesRequest.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tNormalizationPipelinesRequest,
    _writer: BinaryWriter
  ) {
    if (_instance.language) {
      _writer.writeString(1, _instance.language);
    }
  }

  private _language: string;

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tNormalizationPipelinesRequest to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<ListS2tNormalizationPipelinesRequest.AsObject>
  ) {
    _value = _value || {};
    this.language = _value.language;
    ListS2tNormalizationPipelinesRequest.refineValues(this);
  }
  get language(): string {
    return this._language;
  }
  set language(value: string) {
    this._language = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tNormalizationPipelinesRequest.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tNormalizationPipelinesRequest.AsObject {
    return {
      language: this.language
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tNormalizationPipelinesRequest.AsProtobufJSON {
    return {
      language: this.language
    };
  }
}
export module ListS2tNormalizationPipelinesRequest {
  /**
   * Standard JavaScript object representation for ListS2tNormalizationPipelinesRequest
   */
  export interface AsObject {
    language: string;
  }

  /**
   * Protobuf JSON representation for ListS2tNormalizationPipelinesRequest
   */
  export interface AsProtobufJSON {
    language: string;
  }
}

/**
 * Message implementation for ondewo.s2t.ListS2tNormalizationPipelinesResponse
 */
export class ListS2tNormalizationPipelinesResponse implements GrpcMessage {
  static id = 'ondewo.s2t.ListS2tNormalizationPipelinesResponse';

  /**
   * Deserialize binary data to message
   * @param instance message instance
   */
  static deserializeBinary(bytes: ByteSource) {
    const instance = new ListS2tNormalizationPipelinesResponse();
    ListS2tNormalizationPipelinesResponse.deserializeBinaryFromReader(
      instance,
      new BinaryReader(bytes)
    );
    return instance;
  }

  /**
   * Check all the properties and set default protobuf values if necessary
   * @param _instance message instance
   */
  static refineValues(_instance: ListS2tNormalizationPipelinesResponse) {
    _instance.s2tNormalizationPipelines =
      _instance.s2tNormalizationPipelines || [];
  }

  /**
   * Deserializes / reads binary message into message instance using provided binary reader
   * @param _instance message instance
   * @param _reader binary reader instance
   */
  static deserializeBinaryFromReader(
    _instance: ListS2tNormalizationPipelinesResponse,
    _reader: BinaryReader
  ) {
    while (_reader.nextField()) {
      if (_reader.isEndGroup()) break;

      switch (_reader.getFieldNumber()) {
        case 1:
          (_instance.s2tNormalizationPipelines =
            _instance.s2tNormalizationPipelines || []).push(
            _reader.readString()
          );
          break;
        default:
          _reader.skipField();
      }
    }

    ListS2tNormalizationPipelinesResponse.refineValues(_instance);
  }

  /**
   * Serializes a message to binary format using provided binary reader
   * @param _instance message instance
   * @param _writer binary writer instance
   */
  static serializeBinaryToWriter(
    _instance: ListS2tNormalizationPipelinesResponse,
    _writer: BinaryWriter
  ) {
    if (
      _instance.s2tNormalizationPipelines &&
      _instance.s2tNormalizationPipelines.length
    ) {
      _writer.writeRepeatedString(1, _instance.s2tNormalizationPipelines);
    }
  }

  private _s2tNormalizationPipelines: string[];

  /**
   * Message constructor. Initializes the properties and applies default Protobuf values if necessary
   * @param _value initial values object or instance of ListS2tNormalizationPipelinesResponse to deeply clone from
   */
  constructor(
    _value?: RecursivePartial<ListS2tNormalizationPipelinesResponse.AsObject>
  ) {
    _value = _value || {};
    this.s2tNormalizationPipelines = (
      _value.s2tNormalizationPipelines || []
    ).slice();
    ListS2tNormalizationPipelinesResponse.refineValues(this);
  }
  get s2tNormalizationPipelines(): string[] {
    return this._s2tNormalizationPipelines;
  }
  set s2tNormalizationPipelines(value: string[]) {
    this._s2tNormalizationPipelines = value;
  }

  /**
   * Serialize message to binary data
   * @param instance message instance
   */
  serializeBinary() {
    const writer = new BinaryWriter();
    ListS2tNormalizationPipelinesResponse.serializeBinaryToWriter(this, writer);
    return writer.getResultBuffer();
  }

  /**
   * Cast message to standard JavaScript object (all non-primitive values are deeply cloned)
   */
  toObject(): ListS2tNormalizationPipelinesResponse.AsObject {
    return {
      s2tNormalizationPipelines: (this.s2tNormalizationPipelines || []).slice()
    };
  }

  /**
   * Convenience method to support JSON.stringify(message), replicates the structure of toObject()
   */
  toJSON() {
    return this.toObject();
  }

  /**
   * Cast message to JSON using protobuf JSON notation: https://developers.google.com/protocol-buffers/docs/proto3#json
   * Attention: output differs from toObject() e.g. enums are represented as names and not as numbers, Timestamp is an ISO Date string format etc.
   * If the message itself or some of descendant messages is google.protobuf.Any, you MUST provide a message pool as options. If not, the messagePool is not required
   */
  toProtobufJSON(
    // @ts-ignore
    options?: ToProtobufJSONOptions
  ): ListS2tNormalizationPipelinesResponse.AsProtobufJSON {
    return {
      s2tNormalizationPipelines: (this.s2tNormalizationPipelines || []).slice()
    };
  }
}
export module ListS2tNormalizationPipelinesResponse {
  /**
   * Standard JavaScript object representation for ListS2tNormalizationPipelinesResponse
   */
  export interface AsObject {
    s2tNormalizationPipelines: string[];
  }

  /**
   * Protobuf JSON representation for ListS2tNormalizationPipelinesResponse
   */
  export interface AsProtobufJSON {
    s2tNormalizationPipelines: string[];
  }
}
