type Result<T = unknown> = {
    message: string | undefined;
    messages: string[] | undefined;
    success: boolean | undefined;
    value: T | undefined;
};

const resultOfError = <T = unknown>(
    value: any,
    error: string = "An error has occurred"
): Result<T> => {
    return {
        message: value.response?.data?.message ?? error,
        messages: value.response?.data?.messages,
        success: value.response?.data?.success,
        value: value.response?.data?.success
    };
};

const resultOfSuccess = <T = unknown>(value: T): Result<T> => {
    return {
        message: undefined,
        messages: undefined,
        success: true,
        value: value
    };
}

export { resultOfError, resultOfSuccess };
export default Result;
export type { Result };
