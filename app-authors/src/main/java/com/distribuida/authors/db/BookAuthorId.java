package com.distribuida.authors.db;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Embeddable
@Getter
@Setter
@ToString
public class BookAuthorId {
    @Column(name = "books_isbn")
    private String isbn;
    @Column(name = "authors_id")
    private Integer authorId;
}
