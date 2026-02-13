define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:renderTable
   * @description
   * # renderTable
   */
  angular.module('c360App.directives.RenderTable', [])
    .directive('renderTable', function () {
      return {
        templateUrl: './views/directives/renderTable.html',
        restrict: 'E',
        scope: {
          tableData : '=',
          tableOptions :'='
        },
        link: function postLink(scope) {
          scope.sortName = '';
          scope.sortReverse = true;
          scope.sortColumn = function(obj){
            scope.sortName = obj.propertyName;
            scope.sortReverse = !scope.sortReverse;
          };
        }
      };
    });
});
