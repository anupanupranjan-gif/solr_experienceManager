package com.taistech.isolr.v1.manager;

import java.util.HashMap;
import java.util.Map;

import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.response.QueryResponse;

import com.taistech.isolr.request.model.RequestInput;
import com.taistech.isolr.solr.constants.QueryConstants;
import com.taistech.rules.json.model.RootObject;

public class RequestManager {
	

	private Map<String,String> inputMap;
	
	private Map<SolrQuery,QueryResponse> queryResponseMap = new HashMap<SolrQuery,QueryResponse>();
	
	private RequestInput requestInput;
	
	private RootObject jasonObject;

	public Map<String, String> getInputMap() {
		return inputMap;
	}

	public void setInputMap(Map<String, String> inputMap) {
		this.inputMap = inputMap;
		requestInput = inputToObject(inputMap);
	}

	public Map<SolrQuery, QueryResponse> getQueryResponseMap() {
		return queryResponseMap;
	}

	public void setQueryResponseMap(Map<SolrQuery, QueryResponse> queryResponseMap) {
		this.queryResponseMap = queryResponseMap;
	}

	public RequestInput getRequestInput() {
		return requestInput;
	}

	public void setRequestInput(RequestInput requestInput) {
		this.requestInput = requestInput;
	}
	
	private RequestInput inputToObject(Map<String, String> data){
		RequestInput input = new RequestInput();
		for(String key : data.keySet()){
			if(key.equals(QueryConstants.FACET_QUERY_PARAM)){
				String inputString = data.get(key);
				for(String str : inputString.split(",")){
					input.addSelectedFacet(str);
				}
			}
			
			if(key.equalsIgnoreCase(QueryConstants.SEARCH_TERM_PARAM)){
				input.setSearchTerm(data.get(key));
			}
			
			if(key.equalsIgnoreCase(QueryConstants.CONTENT_TYPE_PARAM)){
				input.setContentType(data.get(key));
			}
			
			if(key.equals("sort")){
				input.setSorts(data.get(key));
			}
			if(key.equals("offset")){
				input.setOffset(data.get(key));
			}	
			if(key.equals("recordPerPage")){
				input.setRecordPerPage(data.get(key));
			}
			if(key.equals("searchCollection")){
				input.setSearchCollection(data.get(key));
			}
		}
		return input;
	}

	public RootObject getJasonObject() {
		return jasonObject;
	}

	public void setJasonObject(RootObject jasonObject) {
		this.jasonObject = jasonObject;
	}
	
	
}
