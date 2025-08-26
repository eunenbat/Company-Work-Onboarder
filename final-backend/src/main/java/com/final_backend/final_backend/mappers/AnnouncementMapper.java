package com.final_backend.final_backend.mappers;

import com.final_backend.final_backend.dtos.AnnouncementResponseDto;
import com.final_backend.final_backend.dtos.ProjectRequestDto;
import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.entities.Announcement;
import com.final_backend.final_backend.entities.Project;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface AnnouncementMapper {
    AnnouncementResponseDto entityToDto(Announcement announcement);
    List<AnnouncementResponseDto> entitiesToDtos(List<Announcement> announcements);
}
