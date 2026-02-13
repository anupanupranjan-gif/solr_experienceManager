package com.taistech.rules.handlers;

import java.util.ArrayList;
import java.util.List;

import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.response.QueryResponse;
import org.apache.solr.common.util.NamedList;
import org.apache.solr.common.util.SimpleOrderedMap;

import com.taistech.isolr.response.model.BreadCrumb;
import com.taistech.isolr.response.model.ResponseItem;

public class BreadCrumbHandler extends AbstractHandler {
	@Override
	public void preProcess(SolrQuery query){
		this.setHandlerQuery(query);
	}
	public ResponseItem process(){
		BreadCrumb breadCrumb=new BreadCrumb();
		QueryResponse response = getResponse();
		System.out.println("Breadcrumb response header:---"+response.getResponseHeader());
		NamedList namedList=response.getResponseHeader();
		SimpleOrderedMap solrOrderedMap=(SimpleOrderedMap) namedList.get("params");
		List facetFieldList = new ArrayList();
		facetFieldList=(List) solrOrderedMap.get("facet.field");
		List finalFieldList=new ArrayList();
		if(facetFieldList!=null && !facetFieldList.isEmpty()){
			for(int i=0;i<facetFieldList.size();i++){
				String facetField= (String) facetFieldList.get(i);
				if(facetField.contains("{!ex=")){
					String[] facetFieldAr=facetField.split("}");
					finalFieldList.add(facetFieldAr[1]);
				}else{
					finalFieldList.add(facetField);
				}
			}
		}
		List facetParamList = new ArrayList();		
		Object paraInstance = solrOrderedMap.get("fq");
		if(paraInstance instanceof String){
			facetParamList=null;
		}else{
			facetParamList=(List) paraInstance;
		}
		List finalFacetParamList=new ArrayList();
		if(facetParamList!=null && !facetParamList.isEmpty()){
			for(int i=0;i<facetParamList.size();i++){
				String facetParamField= (String) facetParamList.get(i);
				if(facetParamField.contains("{!tag=")){
					String[] facetFieldAr=facetParamField.split("}");
					finalFacetParamList.add(facetFieldAr[1]);
				}else{
					finalFacetParamList.add(facetParamField);
				}
			}
		}
		List breadCrumbList=new ArrayList();
		if(finalFieldList!=null || !finalFieldList.isEmpty()){
			if(finalFacetParamList!=null && !finalFacetParamList.isEmpty()){
				for(int i=0;i<finalFieldList.size();i++){
					String facet=(String) finalFieldList.get(i);				
					for(int j=0;j<finalFacetParamList.size();j++){
						String param=(String) finalFacetParamList.get(j);
						if(param.contains(facet)){
							breadCrumbList.add(param);
						}
						
					}
				}
			}
		}
		breadCrumb.setBreadCrumbList(breadCrumbList);
		System.out.println("Facets response header:---"+breadCrumb.getBreadCrumbList());
		return breadCrumb;
	}

}
