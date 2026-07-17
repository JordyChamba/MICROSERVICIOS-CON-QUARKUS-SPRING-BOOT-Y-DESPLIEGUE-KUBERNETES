package com.distribuida.books.db;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "books")
@Getter
@Setter
@ToString(exclude = {"inventory"})
public class Book {

    @Id
    @Column(length = 255)
    private String isbn;

    @Column(length = 255)
    private String title;

    private Double price;

    @Version
    private Integer version;

    @OneToOne(mappedBy = "book")
    @JsonIgnore
    private Inventory inventory;
}
