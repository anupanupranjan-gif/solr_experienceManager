document.write('<'+'link rel="stylesheet" href="http://24.173.98.44:8180/css/owl.carousel.min.css" />');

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
        url: "http://24.173.98.44:8180/web/capture/v1/track",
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


 function pushAdditionalData() {
    var tt_dcJsonString = JSON.stringify(tt_dc);
//  alert("calling service to push additional data " + tt_dcJsonString);
    
 }

 function retrieveContainerData(reqObjForCont){
    var reqObjForContJSON = JSON.stringify(reqObjForCont);
    var result = null;
     $.ajax({
        headers: {
            'Content-Type': 'application/json'
        },
        url: "http://24.173.98.44:8180/web/recommendation/v1/products",
        xhrFields: {
            withCredentials: true
        },
        type: "POST",
        dataType: 'json',
        data: reqObjForContJSON, 
        timeout: 5000,
        success: function(data){
            results = data;
            jQuery.getScript( "http://24.173.98.44:8180/js/owl.carousel.min.js", function() {
            showData(results); });


          }});
 }

 function showData(productData){
    var dataForContainer =""; 
    var respData = productData;
    var currPath = "http://" + location.host + "/crs/storeus/";
    if (tt_dc.Account.id == "999999") {
		currPath  = "";
	}
    
    
    $.each ($(".tt_prd_slot"), function(){
     var setContId = $(this).attr("id");
     var objectRes = respData[setContId];
     if (null != objectRes && undefined != objectRes && objectRes.products.length > 0)
     {	
	//if(setContId == '9999991'){
		//console.log("hurray");
	//	dataForContainer +='<div class="item"> <div class="content">  <a href="'+ objectRes.products[i].productLink+ '"> <img src="'+currPath+objectRes.products[i].productImage +'" class="slide-bg" />   '+objectRes.products[i].productName +'   </a>  </div> </div>';
        //}
        //document.getElementById(setContId).innerHTML = dataForContainer;
        //$("#"+setContId).owlCarousel({loop:false, margin:10, nav:true,autoplay: false,responsive:{0:{ items:1},600:{items:3}, 1000:{ items:5}}});
    // 
//	}else {
//		dataForContainer +='<div id="atg_store_spotlight"><ul class="atg_store_product"><div id="atg_store_recentlyViewedProducts"><h3>'+objectRes.title+'</h3></div>';
  //      for (i=0 ; i< objectRes.products.length ;i++) {
    //    dataForContainer +='<li> <a href="'+ objectRes.products[i].productLink+ '"> <span class="atg_store_productImage"><img border="0" src="'+currPath+objectRes.products[i].productImage +'" alt="'+objectRes.products[i].productName+'"/></span><span class="atg_store_productTitle">'+objectRes.products[i].productName +'</span><span class="atg_store_productPrice">'+objectRes.products[i].minPrice +'</span></a> </li>';
      //  }
        //dataForContainer +='</ul></div>';
        //document.getElementById(setContId).innerHTML = dataForContainer;

	//}
	dataForContainer +='<div id="atg_store_spotlight"><ul class="atg_store_product"><div id="atg_store_recentlyViewedProducts"><h3>'+objectRes.title+'</h3></div>';
        for (i=0 ; i< objectRes.products.length ;i++) {
        dataForContainer +='<li> <a href="'+ objectRes.products[i].productLink+ '"> <span class="atg_store_productImage"><img border="0" src="'+currPath+objectRes.products[i].productImage +'" alt="'+objectRes.products[i].productName+'"/></span><span class="atg_store_productTitle">'+objectRes.products[i].productName +'</span><span class="atg_store_productPrice">'+objectRes.products[i].minPrice +'</span></a> </li>';
        }
        dataForContainer +='</ul></div>';
       document.getElementById(setContId).innerHTML = dataForContainer;

        //$("#"+setContId).owlCarousel({loop:false, margin:10, nav:true,autoplay: false,responsive:{0:{ items:1},600:{items:3}, 1000:{ items:5}}});
        }
        dataForContainer = "";
    }
    );
 } 

$( document ).ready(function() {     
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
