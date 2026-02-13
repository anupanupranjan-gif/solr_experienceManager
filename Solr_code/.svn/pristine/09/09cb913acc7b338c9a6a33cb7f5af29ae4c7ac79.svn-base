define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:BannerManagementCtrl
   * @description
   * # BannerManagementCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.BannerManagementCtrl', [])
    .controller('BannerManagementCtrl', ['$rootScope','$scope','$location','UserService',function ($rootScope,$scope,$location,userService) {
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
      this.banners = [
        {
          'name':'Mens Banner',
          'collection': [
            {
              'image': 'https://www.tillys.com/Tillys/content/images/sprt16-home-mens-box.jpg',
              'link': 'https://www.tillys.com/Men/_/N-858'
            }
          ]
        },
        {
          'name':'Womens Banner',
          'collection': [
            {
              'image': 'https://www.tillys.com/Tillys/content/images/sprt16-home-wmns-box.jpg',
              'link': 'https://www.tillys.com/Women/_/N-890'
            }
          ]
        }

      ];
    }]);
});
