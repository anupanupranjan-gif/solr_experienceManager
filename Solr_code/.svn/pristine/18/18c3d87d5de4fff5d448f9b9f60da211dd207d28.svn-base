/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: ProductDetailCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.ProductDetailCtrl'));

    var ProductDetailCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      ProductDetailCtrl = $controller('ProductDetailCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(ProductDetailCtrl.awesomeThings.length).toBe(3);
    });
  });
});
