package com.distribuida.books.rest;

import com.distribuida.books.dto.AuthorDto;
import com.distribuida.books.dto.BookDto;
import com.distribuida.books.clients.AuthorRestClient;
import com.distribuida.books.db.Book;
import com.distribuida.books.repo.BookRepository;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.*;
import org.eclipse.microprofile.rest.client.inject.RestClient;

import java.util.List;

@Path("/books")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Transactional
public class BookRest {

    final BookRepository booksRepository;
    final AuthorRestClient client;

    @Inject
    public BookRest(
            BookRepository booksRepository,
            @RestClient AuthorRestClient client
    ) {
        this.booksRepository = booksRepository;
        this.client = client;
    }

    @Context
    UriInfo uriInfo;

    @GET
    public List<BookDto> findAll() {
        return booksRepository.streamAll()
                .map(book -> {
                    List<AuthorDto> authors;
                    try {
                        authors = client.findByBook(String.valueOf(book.getIsbn()));
                    } catch (Exception e) {
                        authors = List.of();
                    }
                    return BookDto.builder()
                            .isbn(String.valueOf(book.getIsbn()))
                            .title(book.getTitle())
                            .price(book.getPrice())
                            .authors(authors)
                            .inventorySold(book.getInventory() != null ? book.getInventory().getSold() : null)
                            .inventorySupplied(book.getInventory() != null ? book.getInventory().getSupplied() : null)
                            .build();
                })
                .toList();
    }

    @GET
    @Path("/{isbn}")
    public Response getByIsbn(@PathParam("isbn") String isbn) {
        return booksRepository.findByIdOptional(isbn)
                .map(book -> {
                    var authors = client.findByBook(isbn);
                    BookDto dto = BookDto.builder()
                            .isbn(String.valueOf(book.getIsbn()))
                            .title(book.getTitle())
                            .price(book.getPrice())
                            .authors(authors)
                            .inventorySold(book.getInventory() != null ? book.getInventory().getSold() : null)
                            .inventorySupplied(book.getInventory() != null ? book.getInventory().getSupplied() : null)
                            .build();
                    return Response.ok(dto).build();
                })
                .orElse(Response.status(Response.Status.NOT_FOUND).build());
    }

    @POST
    public Response create(Book book) {
        booksRepository.persist(book);
        var url = uriInfo.getAbsolutePathBuilder()
                .path(String.valueOf(book.getIsbn()))
                .build();
        return Response.created(url).build();
    }

    @PUT
    @Path("/{isbn}")
    public Response update(@PathParam("isbn") String isbn, Book book) {
        return booksRepository.findByIdOptional(isbn)
                .map(existing -> {
                    existing.setTitle(book.getTitle());
                    existing.setPrice(book.getPrice());
                    booksRepository.persist(existing);
                    return Response.ok(existing).build();
                })
                .orElse(Response.status(Response.Status.NOT_FOUND).build());
    }

    @DELETE
    @Path("/{isbn}")
    public Response delete(@PathParam("isbn") String isbn) {
        return booksRepository.findByIdOptional(isbn)
                .map(existing -> {
                    booksRepository.delete(existing);
                    return Response.noContent().build();
                })
                .orElse(Response.status(Response.Status.NOT_FOUND).build());
    }
}
