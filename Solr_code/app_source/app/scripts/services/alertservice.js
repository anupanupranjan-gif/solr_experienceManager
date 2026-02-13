define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc service
   * @name c360App.AlertService
   * @description
   * # AlertService
   * Service in the c360App.
   */
  angular.module('c360App.services.AlertService', [])
	.service('AlertService', ['$rootScope',function ($rootScope) {
      var showSuccess = function(message,callBackFn){
        var obj = {
          'message' : message,
          'severity' : 'GREEN',
          'callback' : callBackFn
        };
        $rootScope.$broadcast('show_alert',obj);
      };
      var showFailure = function(message,callBackFn) {
        var obj = {
          'message' : message,
          'severity' : 'RED',
          'callback' : callBackFn
        };
        $rootScope.$broadcast('show_alert',obj);
      };
      return {
        showSuccess : showSuccess,
        showFailure : showFailure
      };
      // AngularJS will instantiate a singleton by calling "new" on this function
    }]);
});
