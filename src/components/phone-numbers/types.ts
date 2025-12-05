export type Provider = "twilio" | "telnyx" | "sip";

export type PhoneNumberItem = {
  id: string;
  provider: Provider;
  number: string;
  country?: string;
  type?: "standard" | "tollfree";
  nickname?: string;
  sip?: {
    terminationUri: string;
    username?: string;
    password?: string;
  };
};
