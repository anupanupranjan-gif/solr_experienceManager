define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:reportsNavigation
   * @description
   * # reportsNavigation
   */
  angular.module('c360App.directives.ReportsNavigation', [])
    .directive('reportsNavigation', ['$location',function ($location) {
      return {
        templateUrl: './views/directives/reportsNavigation.html',
        restrict: 'E',
        scope: {
          ngScope : '='
        },
        link: function postLink(scope) {
          scope.redirectToReport = function(link){
            $location.path(link);
            return false;
          };
        }
      };
    }]);
});
