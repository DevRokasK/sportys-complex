using System.Collections.Immutable;

namespace sports_complex_DOMAIN.Entities.Seed;

public abstract class SeedBase<T> where T : class
{
    private ICollection<T> _seed;

    protected SeedBase()
    {
        _seed = new LinkedList<T>();
    }

    protected SeedBase<T> With(T item)
    {
        _seed.Add(item);

        return this;
    }

    public IEnumerable<T> Get()
    {
        return _seed.ToImmutableArray();
    }
}