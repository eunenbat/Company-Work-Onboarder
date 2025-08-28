package com.final_backend.final_backend.repositories;

import com.final_backend.final_backend.dtos.AnnouncementResponseDto;
import com.final_backend.final_backend.entities.Announcement;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findAll();

//    find all announcements by company
    List<Announcement> findByCompanyId(Long companyId);
    //    find all announcements by company
    List<Announcement> findByCompanyIdOrderByDateDesc(Long companyId);


//    find all announcements by a user
    List<Announcement> findByAuthor(User author);


}
