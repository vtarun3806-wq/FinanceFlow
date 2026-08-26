package com.example.finance.repository;

import com.example.finance.entity.InvestmentAccount;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InvestmentAccountRepository extends JpaRepository<InvestmentAccount, Long> {

    List<InvestmentAccount> findByUserIdOrderByBalanceDesc(Long userId);

    Optional<InvestmentAccount> findByIdAndUserId(Long id, Long userId);
}
