define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:SettingsCtrl
   * @description
   * # SettingsCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.SettingsCtrl', [])
    .controller('SettingsCtrl', ['$rootScope','$scope','$location','UserService',function ($rootScope,$scope,$location,userService) {
      var that = this;
      this.widgetTypes = [];
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          if($scope.profile.userRole.roleName === 'SYSTEM_ADMIN' || $scope.profile.userRole.roleName === 'ADMIN') {
            that.fetchAccountDetails();
          } else {
            $location.path('/dashboard');
            $location.replace();
          }
        }
      };
      this.fetchAccountDetails = function(){
        $scope.fetch = true;
        userService.getAccount(function(data){
          $scope.fetch = false;
          that.params = data.account;
          userService.getAllWidgets(function(data){
            that.allWidgets = data.widgetTypes;
            for (var i = 0; i < that.allWidgets.length; i++) {
              var obj = that.allWidgets[i];
              that.widgetTypes[obj.widgetTypeId] =  that.exists(obj.widgetTypeId);
            }
          });
        });
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
      this.saveSettings = function(){
        that.params.widgetTypes = [];
        for (var i = 0; i < that.allWidgets.length; i++) {
          var obj = that.allWidgets[i];
          if(that.widgetTypes[obj.widgetTypeId]){
            that.params.widgetTypes.push(obj);
          }
        }
        userService.updateAccount(that.params,function(data){
          if(data){
            window.alert('Account settings saved successfully!');
          }
        });
      };
      this.exists = function(widgetId){
        for (var i = 0; i < that.params.widgetTypes.length; i++) {
          var obj = that.params.widgetTypes[i];
          if(widgetId === obj.widgetTypeId) {
            return true;
          }
        }
        return false;
      };
    }]);
});
