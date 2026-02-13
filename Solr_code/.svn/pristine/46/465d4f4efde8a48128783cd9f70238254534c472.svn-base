package com.taistech.rules.handlers;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.apache.commons.lang3.math.NumberUtils;
import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.SolrQuery.SortClause;
import org.apache.solr.client.solrj.response.FacetField;
import org.apache.solr.client.solrj.response.QueryResponse;
import org.apache.solr.common.SolrDocument;
import org.apache.solr.common.SolrDocumentList;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;

import com.taistech.isolr.request.model.RequestInput;
import com.taistech.isolr.response.model.Facet;
import com.taistech.isolr.response.model.Records;
import com.taistech.isolr.response.model.ResponseItem;
import com.taistech.isolr.response.model.TypeAheadResponse;
import com.taistech.rules.handlers.config.TypeAheadConfig;
import com.taistech.rules.json.model.TypeAhead;

public class TypeAheadHandler extends AbstractHandler{
			
		@Autowired
		private TypeAheadConfig config;
		
		@Override
		public void preProcess(SolrQuery query){
			TypeAhead typeAhead=this.getWidgetConfig().getTypeAhead();
			RequestInput input= getManager().getRequestInput();
			String searchTerm=input.getSearchTerm();
			if(!StringUtils.isEmpty(searchTerm)){
				searchTerm=input.getSearchTerm()+"*";
			}
			if(typeAhead.isResultListRequired()){
				query.setQuery(searchTerm.trim());
				if(!StringUtils.isEmpty(typeAhead.getNumberOfResults())){
					if(NumberUtils.isNumber(typeAhead.getNumberOfResults())){
						query.setRows(NumberUtils.toInt(typeAhead.getNumberOfResults()));
					}
				}	
				if(config!=null){
					for(String fieldName : config.getFieldList()){
						query.addField(fieldName);
					}
				}
				if(!StringUtils.isEmpty(typeAhead.getSort())){
					List<SortClause> sortClauses = new ArrayList<SortClause>();
					if( typeAhead.getSort().contains(",")){
						String sortOptions[] = typeAhead.getSort().split(",");					
						for(String sortoption : sortOptions){
							query.addSort(getSortClause(sortoption));
						}
					}else{
						query.addSort(getSortClause(typeAhead.getSort()));
					}				
				}		
			}
			if(typeAhead.isFacetsRequired()){
				List<String> typeAheadFacetList = typeAhead.getFacetList();
				if(typeAheadFacetList!=null && typeAheadFacetList.size()>0){
					for(String typeAheadFacet:typeAheadFacetList){
						String[] facet=typeAheadFacet.split(":");					
						query.addFacetField(facet[0]);
						if(!StringUtils.isEmpty(facet[1])){
							if(NumberUtils.isNumber(facet[1])){
								query.setFacetLimit(NumberUtils.toInt(facet[1]));
								if(NumberUtils.toInt(facet[1])>0){
									query.add("f."+facet[0]+".facet.limit",NumberUtils.toInt(facet[1])+"");
								}
							}
						}
						query.add("f."+facet[0]+".facet.prefix",input.getSearchTerm());					
					}
				}			
				
				query.setFacetMinCount(1);
			}
			this.setHandlerQuery(query);
		}
		
		@Override
		public ResponseItem process(){
			TypeAheadResponse typeaheadResponse =new TypeAheadResponse();
			List<Facet> facetList=new ArrayList<Facet>();
			List<Records> resultList=new ArrayList<Records>();
			long numberOfResults=0l;
			QueryResponse response = getResponse();
			List<FacetField> facetFields = response.getFacetFields();
			for(FacetField facetField:facetFields){
				Facet facet= new Facet();
				facet.setFacetName(facetField.getName());
				Map<String, Long> valueCounts = new LinkedHashMap<String, Long>();
				for (FacetField.Count value : facetField.getValues()) {
					valueCounts.put(value.getName(), value.getCount());
				}
				facet.setFacetValues(valueCounts);
				
				facetList.add(facet);
			}			
			SolrDocumentList solrDocList=response.getResults();
			numberOfResults=solrDocList.getNumFound();
			for(SolrDocument solrDocument:solrDocList){
				Map<String,Object> solrDocMap=solrDocument.getFieldValueMap();
				Map<String, Object> propmap = new HashMap<>();
				for(String str :solrDocMap.keySet()){
					propmap.put(str, solrDocument.getFieldValue(str));
				}
				Records record =new Records();
				record.setRecord(propmap);
				resultList.add(record);
			}
			
			typeaheadResponse.setFacets(facetList);
			typeaheadResponse.setResultsMapList(resultList);
			typeaheadResponse.setTotalNumberOfResults(numberOfResults);
			return typeaheadResponse;
		}
		private SortClause getSortClause(String sort){
			
			SortClause clause = null;
			if(!StringUtils.isEmpty(sort)){
				if(sort.contains(" ")){
					clause = new SortClause(sort.split(" ")[0], sort.split(" ")[1]);
				}
			}
			
			return clause;
		}
}
