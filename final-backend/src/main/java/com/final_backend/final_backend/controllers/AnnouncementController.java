package com.final_backend.final_backend.controllers;

import com.final_backend.final_backend.dtos.AnnouncementRequestDto;
import org.springframework.web.bind.annotation.*;

import com.final_backend.final_backend.dtos.AnnouncementResponseDto;
import com.final_backend.final_backend.services.AnnouncementService;

import lombok.RequiredArgsConstructor;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/announcements")
public class AnnouncementController {

    private final AnnouncementService announcementService;

    @GetMapping("{companyId}")
    public List<AnnouncementResponseDto> getAnnouncementsByCompany(@PathVariable Long companyId) {
        return announcementService.getAnnouncementsByCompany(companyId);
    }

    @PostMapping
    public AnnouncementResponseDto createAnnouncement(@RequestBody AnnouncementRequestDto announcementRequestDto) {
        return announcementService.createAnnouncement(announcementRequestDto);
    }


}