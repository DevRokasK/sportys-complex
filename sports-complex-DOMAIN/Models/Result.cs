namespace sports_complex_DOMAIN.Models;

public class Result<T> : Result
{
    public T? Value { get; set; }

    public static Result<T> Failure()
    {
        return new Result<T>
        {
            Success = false
        };
    }

    public new static Result<T> Failure(string message)
    {
        return new Result<T>
        {
            Success = false,
            Message = message
        };
    }

    public new static Result<T> Failure(IEnumerable<string> messages)
    {
        return new Result<T>
        {
            Success = false,
            Messages = messages
        };
    }

    public new static Result<T> Failure(string message, IEnumerable<string> messages)
    {
        return new Result<T>
        {
            Success = false,
            Message = message,
            Messages = messages
        };
    }

    public static Result<T> Ok(T value)
    {
        return new Result<T>
        {
            Success = true,
            Value = value
        };
    }
}

public class Result
{
    public string? Message { get; set; } = String.Empty;

    public IEnumerable<string>? Messages { get; set; } = Enumerable.Empty<string>();

    public bool Success { get; set; }

    public static Result Failure()
    {
        return new Result
        {
            Success = false
        };
    }

    public static Result Failure(string message)
    {
        return new Result
        {
            Success = false,
            Message = message
        };
    }

    public static Result Failure(IEnumerable<string> messages)
    {
        return new Result
        {
            Success = false,
            Messages = messages
        };
    }

    public static Result Failure(string message, IEnumerable<string> messages)
    {
        return new Result
        {
            Success = false,
            Message = message,
            Messages = messages
        };
    }

    public static Result Ok(List<Entities.Review> reviews)
    {
        return new Result
        {
            Success = true
        };
    }

    public static Result Ok()
    {
        throw new NotImplementedException();
    }
}