define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc service
   * @name c360App.RequestService
   * @description
   * # RequestService
   * Service in the c360App.
   */
  angular.module('c360App.services.RequestService', [])
	.service('RequestService', ['$http','config','$log',function ($http,config,$log) {
      var sendPostRequest = function(url,params,callbackFn){
        $http({
          url: config.apiUrl+url+'?_t='+(new Date()).getTime(),
          method: 'POST',
          data : params
        }).success(function (data) {
          $log.log(data);
          callbackFn(data);
        });
      };
      var sendGetRequest = function(url,callbackFn){
        $http.get(config.apiUrl+url+'?_t='+(new Date()).getTime()).success(function (data) {
          $log.log(data);
          if(callbackFn){
            callbackFn(data);
          }
        });
      };
      return {
        sendGetRequest : sendGetRequest,
        sendPostRequest :sendPostRequest
      };
	// AngularJS will instantiate a singleton by calling "new" on this function
	}]);
});
