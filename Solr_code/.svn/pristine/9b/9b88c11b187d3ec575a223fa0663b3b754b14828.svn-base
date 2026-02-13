define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:WidgetsCtrl
   * @description
   * # WidgetsCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.WidgetsCtrl', [])
    .controller('WidgetsCtrl', ['$rootScope','$scope','$location','UserService',function ($rootScope,$scope,$location,userService) {
      var that = this;
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          that.fetchWidgets();
        }
      };
      this.fetchWidgets = function(){
        userService.getAccount(function(data){
          that.widgetTypes = data.account.widgetTypes;
        });
        userService.getWidgets(function(data){
          that.widgets = data.widgets;
        });
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
    }]);
});
