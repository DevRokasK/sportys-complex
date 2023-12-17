namespace sports_complex_DOMAIN.Entities.Seed;

public class ActivitySeed : SeedBase<Activity>
{
    public ActivitySeed()
    {
        With(new Activity
        {
            Description = "Football fields with various sizes. The minimum size is 30m long and 15m wide.",
            Id = 1,
            Name = "Football",
            RecommendedClients = 6
        });

        With(new Activity
        {
            Description = "Volleyball - a team sport in which two teams of six players are separated by a net." +
                          " Each team tries to score points by grounding a ball on the other team's court under organized rules.",
            Id = 2,
            Name = "Volleyball",
            RecommendedClients = 6
        });

        With(new Activity
        {
            Description = "Basketball court with 5 players on each team.",
            Id = 3,
            Name = "Basketball 5x5",
            RecommendedClients = 10
        });

        With(new Activity
        {
            Description = "Basketball, but with 3 players on each team.",
            Id = 4,
            Name = "Basketball 3x3",
            RecommendedClients = 6
        });

        With(new Activity
        {
            Description = "Tennis court with 2 players on each team. Can also be 1 by 1.",
            Id = 5,
            Name = "Tennis",
            RecommendedClients = 2
        });

        With(new Activity
        {
            Description = "A great place to do some exercises. Equipment is available.",
            Id = 6,
            Name = "Gym",
            RecommendedClients = 1
        });

        With(new Activity
        {
            Description = "Yoga room. Equipment is available, including yoga mats.",
            Id = 7,
            Name = "Yoga",
            RecommendedClients = 1
        });

        With(new Activity
        {
            Description = "A great place to swim. The minimum depth is 1.5m and the maximum depth is 2m.",
            Id = 8,
            Name = "Swimming Pool Small",
            RecommendedClients = 1
        });

        With(new Activity
        {
            Description = "A great place to swim. The minimum depth is 2m and the maximum depth is 3m.",
            Id = 9,
            Name = "Swimming Pool Big",
            RecommendedClients = 1
        });

        With(new Activity
        {
            Description = "A great place to play table games. The room is at least 10m long and 10m wide.",
            Id = 10,
            Name = "Table Games",
            RecommendedClients = 1
        });

        With(new Activity
        {
            Description = "A great place to play computer games or do e-sports. Low ping is guaranteed.",
            Id = 11,
            Name = "Computer Games",
            RecommendedClients = 1
        });
    }
}