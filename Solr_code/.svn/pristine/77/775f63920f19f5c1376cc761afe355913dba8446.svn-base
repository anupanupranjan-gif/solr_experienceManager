function callAjax() {

    var jsonObj = {
    	searchTerm: ""
    };

    $.ajax({
        type: 'POST',
        url: 'http://localhost:8080/web/solr/v1/results',
        data: JSON.stringify(jsonObj),
        contentType: "application/json",
        success : function(result) {
            
        }
    });
}
            
/*function callTypeAhead(){
	
	var searchTerm = document.getElementById('textBox').value;	
	$.ajax({
		type: "GET",
	    url: 'http://localhost:8080/web/solr/v1/results?searchTerm='+searchTerm,
	    dataType: 'jsonp',
	    contentType: "text/html",
	    crossDomain:'true',
	    success: function (data) {
	       $("#rules").html(data);
	    }
    });
}*/

function callTypeAhead(){
	var term=document.getElementById('textBox').value;
	 var jsonObj = {
    	searchTerm:term
    };

    $.ajax({
        type: 'POST',
        url: 'http://localhost:8080/web/solr/v1/results',
        data: JSON.stringify(jsonObj),
        contentType: "application/json",
        success : function(data) {        	
        	var jsonData = $.parseJSON(data);
        	var sourceArr = [2000];
        	var totalResult="Total number of records returned   "+jsonData.TypeAheadWidget.totalNumberOfResults;        	
        	var facets="";
        	var reCordsList="";
        	var result="";        	
        	for (var i = 0; i < jsonData.TypeAheadWidget.facets.length; i++) {
        	    var facet = jsonData.TypeAheadWidget.facets[i];
        	    var facetName=facet.facetName;
        	    var facetValues=facet.facetValues;
        	    var facetValue="";
        	    sourceArr.push(facetName);
        	    for(key in facetValues) {
        	    	facetValue=facetValue+key + ':' + facetValues[key];
        	    	sourceArr.push(key + ':' + facetValues[key]);
        	    }   	   
        	}
        	sourceArr.push(totalResult);
        	for (var j = 0; j < jsonData.TypeAheadWidget.recordsList.length; j++) {        		
        		var records=jsonData.TypeAheadWidget.recordsList[j];        		
        		var record=records.record;
        		var recAttributes="";
        		 for(key in record) {
        			 recAttributes=recAttributes+key + ':' + record[key];
        		 }        		 
        		 sourceArr.push(recAttributes);
        	}
        	$("#textBox").autocomplete({
        	      source: sourceArr
        	    });
        }
    });
}

function getRules(){
	 var jsonObj ={
	    "accountId":"123456"
	};
	 $.ajax({
	        type: 'POST',
	        url: 'http://localhost:8080/admin/controller/v1/getAllRules',
	        data: JSON.stringify(jsonObj),
	        contentType: "application/json",
	        success: function (data) {
	        	var response = $.parseJSON(data);
	 	       $("#rules").html(response);
	        }
	    });
}
