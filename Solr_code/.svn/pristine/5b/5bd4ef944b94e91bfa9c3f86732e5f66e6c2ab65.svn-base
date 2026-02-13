package com.taistech.isolr.v1.controller;

import java.io.IOException;

import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.taistech.rules.json.model.RootObject;

public class Test {
	public static void main(String[] args) throws JsonParseException, JsonMappingException, IOException {
		ObjectMapper mapper = new ObjectMapper();
		String jsonInput = "{\"ruleType\":\"Page\",\"configurations\":{\"layoutType\":\"global\",\"widgetList\":[{\"widgetName\":\"facetedNavWidget\",\"description\":\"this is faceted nav widget\",\"name\":\"FacetedNavigation\",\"facets\":[{\"facetName\":\"category\"},{\"facetName\":\"brand\"},{\"facetName\":\"size\"}]},{\"widgetName\":\"ImageWidget\",\"description\":\"this is banner widget\",\"name\":\"ImageWidget\",\"banner\":{\"imageName\":\"HomePage Banner\",\"imageURL\":\"abc.jpeg\"}},{\"widgetName\":\"ResultsWidget\",\"description\":\"this is Resultslist widget\",\"name\":\"ReusltsWidget\",\"resultsList\":{\"recordsPerPage\":\"20\",\"numberOfPages\":\"10\"}}]}}";

		RootObject jsonMapper = mapper.readValue(jsonInput, RootObject.class);
		System.out.println("Json Mapper:"+jsonMapper);
	}
}
