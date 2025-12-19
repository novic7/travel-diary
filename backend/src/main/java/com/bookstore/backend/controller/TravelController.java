package com.bookstore.backend.controller;

import com.bookstore.backend.model.TravelRecord;
import com.bookstore.backend.repository.TravelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/travels")
@CrossOrigin(origins = "http://localhost:5173")
public class TravelController {

    @Autowired
    private TravelRepository repository;

    @GetMapping("/public")
    public List<TravelRecord> getPublic() {
        return repository.findByIsPublicTrue();
    }

    @PostMapping
    public TravelRecord create(@RequestBody TravelRecord record) {
        return repository.save(record);
    }
}
