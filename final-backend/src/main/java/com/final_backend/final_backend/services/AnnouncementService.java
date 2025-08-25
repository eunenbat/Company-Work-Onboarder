package com.final_backend.final_backend.services;

/*
* /announcements/{companyId} - GET all announcements associated with company
*
* */

import com.final_backend.final_backend.dtos.AnnouncementRequestDto;
import com.final_backend.final_backend.dtos.AnnouncementResponseDto;

import java.util.List;

public interface AnnouncementService {
    List<AnnouncementResponseDto> getAnnouncementsByCompany(Long companyId);
    AnnouncementResponseDto createAnnouncement(AnnouncementRequestDto announcementRequestDto);
}
