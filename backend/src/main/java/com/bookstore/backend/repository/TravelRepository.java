package com.bookstore.backend.repository;

import com.bookstore.backend.model.TravelRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TravelRepository extends JpaRepository<TravelRecord, Long> {
    List<TravelRecord> findByIsPublicTrue();
}
