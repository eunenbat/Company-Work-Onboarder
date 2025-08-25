package com.final_backend.final_backend.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.AnnouncementRequestDto;
import com.final_backend.final_backend.dtos.AnnouncementResponseDto;
import com.final_backend.final_backend.services.AnnouncementService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AnnouncementServiceImpl implements AnnouncementService {

	@Override
	public List<AnnouncementResponseDto> getAnnouncementsByCompany(Long companyId) {
		// TODO Auto-generated method stub
		throw new UnsupportedOperationException("Unimplemented method 'getAnnouncementsByCompany'");
	}

	@Override
	public AnnouncementResponseDto createAnnouncement(AnnouncementRequestDto announcementRequestDto) {
		// TODO Auto-generated method stub
		throw new UnsupportedOperationException("Unimplemented method 'createAnnouncement'");
	}
    
}