type Result<T = unknown> = {
    message: string | undefined;
    messages: string[] | undefined;
    success: boolean | undefined;
    value: T | undefined;
};

class ResultBase<T = unknown> implements Result<T> {
    public message: string | undefined = undefined;
    public messages: string[] | undefined = undefined;
    public success: boolean | undefined = undefined;
    public value: T | undefined = undefined;

    public constructor(result?: Partial<Result<T>>) {
        this.message = result?.message;
        this.messages = result?.messages;
        this.success = result?.success;
        this.value = result?.value;
    }
}

export { ResultBase };
export default Result;
export type { Result  };
