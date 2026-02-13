package com.taistech.isolr.request.model;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


import com.taistech.isolr.solr.constants.QueryConstants;

public class RequestInput {

	private Map<String,List<String>> selectedFacets = new HashMap<String,List<String>>();
	
	private String sorts;
	
	private String recordPerPage;
	
	private String offset;
	
	private String accountId;
	
	private String searchCollection;
	
	private String searchTerm = QueryConstants.DEFAULT_SEARCH_TERM;
	
	private String contentType;

	private List<String> selectedFacetsList = new ArrayList<String>();

	public Map<String, List<String>> getSelectedFacets() {
		return selectedFacets;
	}

	public void setSelectedFacets(Map<String, List<String>> selectedFacets) {
		this.selectedFacets = selectedFacets;
	}

	public void addSelectedFacet(String selectedFacet) {
		selectedFacetsList.add(selectedFacet);
		if(selectedFacet.contains(QueryConstants.FACET_VALUE_SPERATOR)){
			String[] splitedValue = selectedFacet.split(QueryConstants.FACET_VALUE_SPERATOR);
			String facetName=splitedValue[0];
			String facetValue=splitedValue[1];
				if(selectedFacets.keySet().contains(facetName)){
					selectedFacets.get(facetName).add(facetValue);
				}else{
					List<String> list = new ArrayList<String>();
					list.add(facetValue);
					selectedFacets.put(facetName, list);
				}
			//selectedFacets
			//selectedFacets.put(key, value);
			
		}
		//selectedFacets.add(selectedFacet);
	}
	


	public String getSorts() {
		return sorts;
	}

	public void setSorts(String sorts) {
		this.sorts = sorts;
	}

	public String getRecordPerPage() {
		return recordPerPage;
	}

	public void setRecordPerPage(String recordPerPage) {
		this.recordPerPage = recordPerPage;
	}

	public String getOffset() {
		return offset;
	}

	public void setOffset(String offset) {
		this.offset = offset;
	}

	public String getAccountId() {
		return accountId;
	}

	public void setAccountId(String accountId) {
		this.accountId = accountId;
	}

	public String getSearchTerm() {
		return searchTerm;
	}

	public void setSearchTerm(String searchTerm) {
		this.searchTerm = searchTerm;
	}

	public List<String> getSelectedFacetsList() {
		return selectedFacetsList;
	}

	public void setSelectedFacetsList(List<String> selectedFacetsList) {
		this.selectedFacetsList = selectedFacetsList;
	}
	

	public String getSearchCollection() {
		return searchCollection;
	}

	public void setSearchCollection(String searchCollection) {
		this.searchCollection = searchCollection;
	}


	public String getContentType() {
		return contentType;
	}

	public void setContentType(String contentType) {
		this.contentType = contentType;
	}

	@Override
	public String toString() {
		String returnData = "Sorts: "+sorts+" "+"Record Per Page: "+ recordPerPage+" "+"Offset: "+offset+" "+"Selected Facets: "+ selectedFacets;
		return returnData;
	}
}
