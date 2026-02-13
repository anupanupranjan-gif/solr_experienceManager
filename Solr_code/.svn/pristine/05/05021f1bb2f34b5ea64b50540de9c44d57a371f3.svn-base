package com.taistech.rules.handlers;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.apache.commons.lang3.math.NumberUtils;
import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.response.FacetField;
import org.apache.solr.client.solrj.response.IntervalFacet;
import org.apache.solr.client.solrj.response.QueryResponse;
import org.springframework.util.StringUtils;

import com.taistech.isolr.response.model.Facet;
import com.taistech.isolr.response.model.FacetCollection;
import com.taistech.isolr.response.model.ResponseItem;
import com.taistech.isolr.solr.constants.QueryConstants;
import com.taistech.rules.json.model.Facets;

public class FacetHandler extends AbstractHandler{
	
	private List<String> hierarchical;
	@Override
	public void preProcess(SolrQuery query){
		List<Facets> facetList = this.getWidgetConfig().getFacets();
		System.out.println("Facets List :"+facetList);
		query.setFacet(true);
		query.setFacetMinCount(1);
		for(Facets facet:facetList){
			List<String> selectedFacets =  getManager().getRequestInput().getSelectedFacets().get(facet.getFacetName().getValue());
			StringBuffer facetsBuffer = new StringBuffer();
			boolean isFacetValueSelected = false;
			if(selectedFacets!=null && selectedFacets.size()>0){
				isFacetValueSelected = true;
				for(String tempfacet : selectedFacets){
					if(facetsBuffer.length()>0){
						facetsBuffer.append(" OR ");
					}
					facetsBuffer.append(tempfacet);
				}
			}		
			//if(selectedFacets)
			if("true".equalsIgnoreCase(facet.getRange().getValue())){
				// get intervals: logic can change
				String intervsl = facet.getIntervals().getValue();
				String intervals = "["+intervsl+"]";
				
				
				if(intervals!=null && !intervals.isEmpty()){
					query.add("facet.interval","{!ex="+facet.getFacetName().getValue()+"_1}"+facet.getFacetName().getValue());
					//for(String interval: intervals){
						query.add("f."+facet.getFacetName().getValue()+".facet.interval.set",intervals);						
					//}
				}
				if(isFacetValueSelected){
					//query.set(QueryConstants.FACET_QUERY_PARAM, "{!tag="+facet.getFacetName()+"_1}"+facet.getFacetName()+":("+facetsBuffer.toString()+")");
					query.add(QueryConstants.FACET_QUERY_PARAM, "{!tag="+facet.getFacetName().getValue()+"_1}"+facet.getFacetName().getValue()+":("+facetsBuffer.toString()+")");
				}
				
			} else{
				
				if("true".equalsIgnoreCase(facet.getMulti().getValue())){
					System.out.println("Multi Select");
					//query.set("facet.field", "{!ex="+facet.getFacetName()+"_1}"+facet.getFacetName());
					query.add("facet.field", "{!ex="+facet.getFacetName().getValue()+"_1}"+facet.getFacetName().getValue());
					if(isFacetValueSelected){
						//query.set(QueryConstants.FACET_QUERY_PARAM, "{!tag="+facet.getFacetName()+"_1}"+facet.getFacetName()+":("+facetsBuffer.toString()+")");
						query.add(QueryConstants.FACET_QUERY_PARAM, "{!tag="+facet.getFacetName().getValue()+"_1}"+facet.getFacetName().getValue()+":("+facetsBuffer.toString()+")");
					}
	
				}else{
					System.out.println("Single Select");
					
					query.addFacetField(facet.getFacetName().getValue());
					if(isFacetValueSelected){
						query.add(QueryConstants.FACET_QUERY_PARAM, facet.getFacetName().getValue()+":("+facetsBuffer.toString()+")");
					}
					
				}
			}
			
			query.setFacetLimit(Integer.parseInt(facet.getNoOfFacets().getValue()));
			if(!StringUtils.isEmpty(facet.getSort().getValue())){
				//query.setFacetSort(facet.getSort());
				query.add("f."+facet.getFacetName().getValue()+".facet.sort",facet.getSort().getValue());
			}
			if(Integer.parseInt(facet.getNoOfFacets().getValue())>0){
				query.add("f."+facet.getFacetName().getValue()+".facet.limit",Integer.parseInt(facet.getNoOfFacets().getValue())+"");
			}
			
			if(hierarchical!=null && hierarchical.contains(facet.getFacetName())){
				if(isFacetValueSelected){
					String facetHierarchy="";
					if(NumberUtils.isNumber(selectedFacets.get(0).split("-")[0])){
						int nextValue = NumberUtils.toInt(selectedFacets.get(0).split("-")[0]);
						facetHierarchy = facetsBuffer.toString().replaceAll(nextValue+"",(++nextValue)+"");
					}
							
					query.add("f."+facet.getFacetName().getValue()+".facet.prefix",facetHierarchy);
					
				}else{
					query.add("f."+facet.getFacetName().getValue()+".facet.prefix","1-");
				}
			}
		}
		this.setHandlerQuery(query);
	}
	@Override
	public ResponseItem process(){
		FacetCollection collection = new FacetCollection();
		//List<Object> facet;
		List<Facet> facetList=new ArrayList<Facet>();
		QueryResponse response = getResponse();
		List<FacetField> facetFields = response.getFacetFields();
		for(FacetField facetField:facetFields){
			Facet facet= new Facet();
			facet.setFacetName(facetField.getName());
			//List<FacetField.Count> facetValues=facetField.getValues();
			Map<String, Long> valueCounts = new LinkedHashMap<String, Long>();
			for (FacetField.Count value : facetField.getValues()) {
				valueCounts.put(value.getName(), value.getCount());
			}
			facet.setFacetValues(valueCounts);
			
			facetList.add(facet);
		}
		List<IntervalFacet> intervalFacets = response.getIntervalFacets();
		for(IntervalFacet intervalFacet:intervalFacets){
			Facet facet= new Facet();
			facet.setFacetName(intervalFacet.getField());
			Map<String, Long> valueCounts = new LinkedHashMap<String, Long>();
			for (IntervalFacet.Count value : intervalFacet.getIntervals()) {
				valueCounts.put(value.getKey(), Long.valueOf(value.getCount()));
			}
			facet.setFacetValues(valueCounts);
			
			facetList.add(facet);
		}
		
		collection.setFacets(facetList);		
		return collection;
	}
	public List<String> getHierarchical() {
		return hierarchical;
	}
	public void setHierarchical(List<String> hierarchical) {
		this.hierarchical = hierarchical;
	}
	
	
}



