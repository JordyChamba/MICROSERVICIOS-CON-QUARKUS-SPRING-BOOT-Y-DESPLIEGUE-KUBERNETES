package com.distribuida.authors.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Value;

import java.io.Serializable;

@Value
@Builder
@AllArgsConstructor
public class AuthorDto implements Serializable {
    Integer id;
    String name;
}
