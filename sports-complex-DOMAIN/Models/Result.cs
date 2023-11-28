namespace sports_complex_DOMAIN.Models;

public class Result<T> : Result
{
    public T? Value { get; set; }

    public static Result<T> Failure() => new()
    {
        Success = false
    };

    public static Result<T> Failure(string message) => new()
    {
        Success = false,
        Message = message
    };

    public new static Result<T> Failure(IEnumerable<string> messages) => new()
    {
        Success = false,
        Messages = messages
    };

    public static Result<T> Failure(string message, IEnumerable<string> messages) => new()
    {
        Success = false,
        Message = message,
        Messages = messages
    };

    public static Result<T> Ok(T value) => new()
    {
        Success = true,
        Value = value
    };
}

public class Result
{
    public string? Message { get; set; } = string.Empty;

    public IEnumerable<string>? Messages { get; set; } = Enumerable.Empty<string>();

    public bool Success { get; set; }

    public static Result Failure() => new()
    {
        Success = false
    };

    public static Result Failure(string message) => new()
    {
        Success = false,
        Message = message
    };

    public static Result Failure(IEnumerable<string> messages) => new()
    {
        Success = false,
        Messages = messages
    };

    public static Result Failure(string message, IEnumerable<string> messages) => new()
    {
        Success = false,
        Message = message,
        Messages = messages
    };

    public static Result Ok() => new()
    {
        Success = true
    };
}