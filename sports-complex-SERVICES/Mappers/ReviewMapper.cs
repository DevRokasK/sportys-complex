using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Review;

public class ReviewMapper : Profile
{
    public ReviewMapper()
    {
        CreateMap<Review, ReviewView>().ForAllMembers(o => o.Ignore());

        CreateMap<Review, ReviewView>()
            .ForMember(d => d.Comment, o => o.MapFrom(s => s.Comment))
            .ForMember(d => d.Date, o => o.MapFrom(s => s.Date))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
            .ForMember(d => d.RoomId, o => o.MapFrom(s => s.RoomId))
            .ForMember(d => d.Score, o => o.MapFrom(s => s.Score))
            .ForMember(d => d.UserId, o => o.MapFrom(s => s.UserId));
    }
}