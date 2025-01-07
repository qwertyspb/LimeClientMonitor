namespace Monitor.Core;

public class Error(string code, string message) : IEquatable<Error>
{
    public string Code { get; } = code;
    public string Message { get; } = message;

    public static readonly Error None = new(string.Empty, string.Empty);
    public static readonly Error NullValue = new("Error.NullValue", "The specified result value is null.");

    public static implicit operator string(Error error) => error.Code;

    public bool Equals(Error other)
    {
        if (other is null) return false;
        if (ReferenceEquals(this, other)) return true;
        return Code == other.Code && Message == other.Message;
    }

    public override bool Equals(object obj)
    {
        if (obj is null) return false;
        if (ReferenceEquals(this, obj)) return true;
        return obj.GetType() == GetType() && Equals((Error)obj);
    }

    public override int GetHashCode() => HashCode.Combine(Code, Message);

    public static bool operator ==(Error left, Error right) => Equals(left, right);

    public static bool operator !=(Error left, Error right) => !Equals(left, right);

    public override string ToString() => Code;
}