define(['angular','jquery'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:alert
   * @description
   * # alert
   */
  angular.module('c360App.directives.Alert', [])
    .directive('alert', [function () {
      return {
        templateUrl: './views/directives/alert.html',
        restrict: 'E',
        scope: { },
        transclude: true,
        replace: true,
        link: function postLink(scope,panel) {
          scope.$on('show_alert',function(event,alert){
            var array = window.sessionStorage.getItem('closedAlertIds') || '';
            if(array.indexOf(alert.alertId) === -1) {
              var alertPane= $('<div class="alert alert-dismissible" role="alert"><button type="button" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button></div>');
              var alertClass = 'alert-warning';
              switch(alert.severity){
                case 'GREEN' : alertClass = 'alert-success'; break;
                case 'RED' : alertClass = 'alert-danger'; break;
                case 'BLUE' : alertClass = 'alert-info'; break;
              }
              alertPane.addClass(alertClass);
              alertPane.data('alertObj',alert);
              alertPane.append(alert.message);
              panel.append(alertPane);
              alertPane.on('click','button',function(){
                var obj = alertPane.data('alertObj');
                var id = obj.alertId;
                if(id){
                  var array = JSON.parse(window.sessionStorage.getItem('closedAlertIds')) || [];
                  array.push(id);
                  window.sessionStorage.setItem('closedAlertIds',JSON.stringify(array));
                }
                alertPane.remove();
                if(obj.callback) {
                  obj.callback();
                }
              });
            }
          });
        }
      };
    }]);
});
