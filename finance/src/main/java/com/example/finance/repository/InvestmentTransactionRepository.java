package com.example.finance.repository;

import com.example.finance.entity.InvestmentTransaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvestmentTransactionRepository extends JpaRepository<InvestmentTransaction, Long> {

    List<InvestmentTransaction> findByUserIdOrderByDateDesc(Long userId);

    List<InvestmentTransaction> findByAccountIdOrderByDateDesc(Long accountId);
}
