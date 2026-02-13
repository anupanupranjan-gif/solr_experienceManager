/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: ProductSummaryCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.ProductSummaryCtrl'));

    var ProductSummaryCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      ProductSummaryCtrl = $controller('ProductSummaryCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(ProductSummaryCtrl.awesomeThings.length).toBe(3);
    });
  });
});
