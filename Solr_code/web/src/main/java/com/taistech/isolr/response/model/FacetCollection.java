package com.taistech.isolr.response.model;

import java.util.List;

public class FacetCollection extends ResponseItem {
	//private List<Facet> facets;

	public List<Facet> getFacets() {
		return (List<Facet>)get("facets") ;
	}

	public void setFacets(List<Facet> facets) {
		put("facets", facets);
		//this.facets = facets;
	}
	
	

	
}
