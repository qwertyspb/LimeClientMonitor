namespace Monitor.Domain.Extensions;

public static class EnumExtensions
{
    public static T ToType<T>(this int value) where T : Enum
        => (T)Enum.ToObject(typeof(T), value);
}