package com.distribuida.customers.rest;

import com.distribuida.customers.db.Customer;
import com.distribuida.customers.repo.CustomerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customers")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "https://*.apps.sandbox-m2.ll98.p1.openshiftapps.com", "https://*.apps.sandbox-ocp4-17.openshiftapps.com", "https://*.apps.rm2.thpm.p1.openshiftapps.com", "https://*.apps.kaandradec-dev.rm2.thpm.p1.openshiftapps.com"})
public class CustomerRest {

    private final CustomerRepository customerRepository;

    public CustomerRest(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @GetMapping
    public List<Customer> getAll(@RequestParam(required = false) String email) {
        if (email != null && !email.isEmpty()) {
            return customerRepository.findByEmail(email).stream().toList();
        }
        return customerRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Customer> getById(@PathVariable Integer id) {
        return customerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Customer customer) {
        if (customerRepository.existsByEmail(customer.getEmail())) {
            return ResponseEntity.badRequest().body("Email already exists");
        }
        customer.setVersion(1);
        Customer saved = customerRepository.save(customer);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Customer> update(@PathVariable Integer id, @RequestBody Customer customer) {
        return customerRepository.findById(id)
                .map(existing -> {
                    existing.setFirstName(customer.getFirstName());
                    existing.setLastName(customer.getLastName());
                    existing.setEmail(customer.getEmail());
                    existing.setPhone(customer.getPhone());
                    existing.setAddress(customer.getAddress());
                    return ResponseEntity.ok(customerRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        return customerRepository.findById(id)
                .map(existing -> {
                    customerRepository.delete(existing);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
