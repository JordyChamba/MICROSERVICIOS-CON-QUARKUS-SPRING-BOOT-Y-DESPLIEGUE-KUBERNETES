package com.distribuida.authors.repo;

import com.distribuida.authors.db.Author;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;

import java.util.List;

@Transactional
@ApplicationScoped
public class AuthorRepository implements PanacheRepositoryBase<Author, Integer> {

    public List<Author> findByBook(String isbn) {
        return getEntityManager()
                .createQuery("""
                        select ba.author
                        from BookAuthor ba
                        where ba.id.isbn = :isbn
                        """, Author.class)
                .setParameter("isbn", isbn)
                .getResultList();
    }
}
