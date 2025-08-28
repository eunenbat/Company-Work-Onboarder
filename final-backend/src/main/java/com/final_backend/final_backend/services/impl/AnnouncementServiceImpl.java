package com.final_backend.final_backend.services.impl;

import java.time.LocalDateTime;
import java.util.List;

import com.final_backend.final_backend.entities.Announcement;
import com.final_backend.final_backend.mappers.AnnouncementMapper;
import com.final_backend.final_backend.repositories.AnnouncementRepository;
import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.AnnouncementRequestDto;
import com.final_backend.final_backend.dtos.AnnouncementResponseDto;
import com.final_backend.final_backend.services.AnnouncementService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AnnouncementServiceImpl implements AnnouncementService {

	private final AnnouncementRepository announcementRepository;
	private final AnnouncementMapper announcementMapper;

	@Override
	public List<AnnouncementResponseDto> getAnnouncementsByCompany(Long companyId) {
		List<Announcement> announcements = announcementRepository.findByCompanyIdOrderByDateDesc(companyId);
		return announcementMapper.entitiesToDtos(announcements);
//        return announcements.stream()
//                .map(announcementMapper::entityToDto)
//                .toList();
	}

	@Override
	public AnnouncementResponseDto createAnnouncement(AnnouncementRequestDto announcementRequestDto) {
		Announcement announcement = new Announcement();
		announcement.setTitle(announcementRequestDto.getTitle());
		announcement.setMessage(announcementRequestDto.getMessage());
		announcement.setAuthor(announcementRequestDto.getAuthor());
		announcement.setCompany(announcementRequestDto.getCompany());
        announcement.setDate(LocalDateTime.now());

		return announcementMapper.entityToDto(announcementRepository.saveAndFlush(announcement));
	}
    
}