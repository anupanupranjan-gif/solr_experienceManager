if (typeof tt_dc === 'undefined' || tt_dc === null) {
    var tt_dc = {};
}

var reqObjForCont = {};
    
//ajax call the backend service to push data with following
function onLoadLogging () {
	var tt_dcJsonString = JSON.stringify(tt_dc);
//alert("calling service to push data " + tt_dcJsonString);

        $.ajax({
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        url: "https://24.173.98.44:8443/web/capture/v1/track",
        xhrFields: {
            withCredentials: true
        },
        data:tt_dcJsonString,
        type: "POST",
        dataType: 'json',
        timeout: 2000,
        success: function(result){
            /*alert("done");*/
        }});


 }

function retrieveContainerData(reqObjForCont){
    var reqObjForContJSON = JSON.stringify(reqObjForCont);
    var result = null;
     $.ajax({
        headers: {
            'Content-Type': 'application/json'
        },
        url: "https://24.173.98.44:8443/web/recommendation/v1/products",
        xhrFields: {
            withCredentials: true
        },
        type: "POST",
        dataType: 'json',
        data: reqObjForContJSON, 
        timeout: 5000,
        success: function(data){
            results = data;
            showData(results);

          }});
 }

 /*function showData(productData){
    var dataForContainer =""; 
    var respData = productData;
    var currPath = "";
   
    $.each ($(".tt_prd_slot"), function(){
     var setContId = $(this).attr("id");
     var objectRes = respData[setContId];
     if (null != objectRes && undefined != objectRes && objectRes.products.length > 0)
     { 
 	for (i=0 ; i< objectRes.products.length ;i++) {
        dataForContainer +='<div class="item"> <div class="content">  <a href="'+ objectRes.products[i].productLink+ '"> <img src="'+currPath+objectRes.products[i].productImage +'" class="slide-bg" />   '+objectRes.products[i].productName +'   </a>  </div> </div>';
        }
        dataForContainer += '</div>';
	$("#"+setContId).wrap($("<div class='container' style='clear:both;'></div>"));
	$("<h2>" + objectRes.title + "</h2>").insertBefore($("#"+setContId));
	
        document.getElementById(setContId).innerHTML = dataForContainer;
 	$("#"+setContId).owlCarousel({loop:false, margin:10, nav:!0,navText:['<i class="fa fa-chevron-circle-left fa-2x"></i>','<i class="fa fa-chevron-circle-right fa-2x"></i>'],
 			autoplay: false,responsive:{0:{ items:1},600:{items:3}, 1000:{ items:5}}});
        }
        dataForContainer = "";
    }
    );
 } */
 
 function showData(productData){
    var dataForContainer =""; 
    var respData = productData;
    var currPath = "";
   
    $.each ($(".tt_prd_slot"), function(){
     var setContId = $(this).attr("id");
     var objectRes = respData[setContId];
     if (null != objectRes && undefined != objectRes && objectRes.products.length > 0)
     { 
 	for (i=0 ; i< objectRes.products.length ;i++) {
    	dataForContainer +='<div class="col-md-3 col-sm-6"> <div class="product-listing" style="height:420px;max-width:250px;">   <div class="text-center"> <a href="'+ objectRes.products[i].productLink+ '"> <img src="'+currPath+objectRes.products[i].productImage +'" class="product-image"/> </a></div><h4>  '+objectRes.products[i].brandName +'   </h4><h3>  '+objectRes.products[i].productName +'   </h3><div class="spacer"></div> <div class="product-available">AvailableTEST</div><div class="spacer"></div> <p class="price"><i class="fa fa-tag"></i> $'+ objectRes.products[i].minPrice+'</p><div class="spacer"></div> <div class="product-buttons"><a class="btn btn-sm btn-default" href="'+ objectRes.products[i].productLink+ '">Details</a></div></div> </div>';
                }
        dataForContainer += '</div>';
	$("#"+setContId).wrap($("<div class='row'></div>"));
	$("<div class='col-md-12'><h3>" + objectRes.title + "</h3></div>").insertBefore($("#"+setContId));
	
        document.getElementById(setContId).innerHTML = dataForContainer;
 	}
        dataForContainer = "";
    }
    );
 } 
 

jQuery( document ).ready(function($) {     
$(".tt_prd_slot").click (function(){
    containerID = $(this).attr("id");
    // Storing the data:
    localStorage.setItem("containerID",containerID);
     });
     
//create div in PDP to set referrer <div class="productReferred" style="display:none;"> </div>
      $.each ($(".productReferred"), function(){
     var referURL = document.referrer;

     var isContainerId = localStorage.getItem("containerID");
     $(this).html(referURL + "containerID " +isContainerId);
    
    localStorage.removeItem("containerID");
    });
    
// call to render container data for all slots on the page
if($(".tt_prd_slot").length > 0) {
	reqObjForCont.Account = tt_dc.Account;

	 $.each ($(".tt_prd_slot"), function(){
    var currContId = $(this).attr("id");
    var wid_params = $(this).data("widget-param");
    if (undefined != wid_params ) reqObjForCont[currContId] =wid_params;
    else  reqObjForCont[currContId] = {"NA":"NA"};
    });

    retrieveContainerData(reqObjForCont);    
        }
});