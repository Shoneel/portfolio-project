declare module "@emailjs/browser" {
  export interface EmailJSResponseStatus {
    status: number;
    text: string;
  }

  const emailjs: {
    sendForm(
      serviceId: string,
      templateId: string,
      form: HTMLFormElement,
      publicKey: string,
    ): Promise<EmailJSResponseStatus>;
  };

  export default emailjs;
}
