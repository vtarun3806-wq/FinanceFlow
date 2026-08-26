package com.example.finance.controller;

import com.example.finance.dto.request.HoldingRequest;
import com.example.finance.dto.request.InvestmentAccountRequest;
import com.example.finance.dto.request.InvestmentTransactionRequest;
import com.example.finance.dto.response.HoldingResponse;
import com.example.finance.dto.response.InvestmentAccountResponse;
import com.example.finance.dto.response.InvestmentTransactionResponse;
import com.example.finance.service.InvestmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/investments")
@RequiredArgsConstructor
public class InvestmentController {

    private final InvestmentService investmentService;

    @GetMapping("/accounts")
    public ResponseEntity<List<InvestmentAccountResponse>> getAllAccounts() {
        return ResponseEntity.ok(investmentService.getAllAccounts());
    }

    @PostMapping("/accounts")
    public ResponseEntity<InvestmentAccountResponse> createAccount(@Valid @RequestBody InvestmentAccountRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(investmentService.createAccount(request));
    }

    @DeleteMapping("/accounts/{id}")
    public ResponseEntity<Void> deleteAccount(@PathVariable Long id) {
        investmentService.deleteAccount(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/holdings")
    public ResponseEntity<List<HoldingResponse>> getAllHoldings() {
        return ResponseEntity.ok(investmentService.getAllHoldings());
    }

    @PostMapping("/holdings")
    public ResponseEntity<HoldingResponse> createHolding(@Valid @RequestBody HoldingRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(investmentService.createHolding(request));
    }

    @DeleteMapping("/holdings/{id}")
    public ResponseEntity<Void> deleteHolding(@PathVariable Long id) {
        investmentService.deleteHolding(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<InvestmentTransactionResponse>> getAllTransactions() {
        return ResponseEntity.ok(investmentService.getAllTransactions());
    }

    @PostMapping("/transactions")
    public ResponseEntity<InvestmentTransactionResponse> recordTransaction(@Valid @RequestBody InvestmentTransactionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(investmentService.recordTransaction(request));
    }
}
