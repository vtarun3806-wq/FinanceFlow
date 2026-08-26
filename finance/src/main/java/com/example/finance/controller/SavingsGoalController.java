package com.example.finance.controller;

import com.example.finance.dto.request.SavingsContributionRequest;
import com.example.finance.dto.request.SavingsGoalRequest;
import com.example.finance.dto.response.SavingsContributionResponse;
import com.example.finance.dto.response.SavingsGoalResponse;
import com.example.finance.service.SavingsGoalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/savings-goals")
@RequiredArgsConstructor
public class SavingsGoalController {

    private final SavingsGoalService savingsGoalService;

    @GetMapping
    public ResponseEntity<List<SavingsGoalResponse>> getAll() {
        return ResponseEntity.ok(savingsGoalService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavingsGoalResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(savingsGoalService.getById(id));
    }

    @GetMapping("/{id}/contributions")
    public ResponseEntity<List<SavingsContributionResponse>> getContributions(@PathVariable Long id) {
        return ResponseEntity.ok(savingsGoalService.getContributions(id));
    }

    @PostMapping
    public ResponseEntity<SavingsGoalResponse> create(@Valid @RequestBody SavingsGoalRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(savingsGoalService.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingsGoalResponse> update(@PathVariable Long id, @Valid @RequestBody SavingsGoalRequest request) {
        return ResponseEntity.ok(savingsGoalService.update(id, request));
    }

    @PostMapping("/{id}/contributions")
    public ResponseEntity<SavingsGoalResponse> contribute(@PathVariable Long id,
                                                          @Valid @RequestBody SavingsContributionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(savingsGoalService.contribute(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        savingsGoalService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
