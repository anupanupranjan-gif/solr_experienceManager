define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc service
   * @name c360App.reportConstants
   * @description
   * # reportConstants
   * Constant in the c360App.
   */
  angular.module('c360App.services.ReportConstants', [])
	.constant('ReportConstants', {
      'filters' : {
        'brand' : {
          'label' : 'Brand',
          'filter' : 'brand',
          'table' : 'RevenueByBrand',
          'clickableColumn':'brandName',
          'subFilter' : {
            'label' : 'Brand',
            'filter' : 'brand',
            'table' : 'RevenueByProduct',
            'clickableColumn':'productId',
            'subFilter' : {
              'label' : 'Product Details',
              'filter':'product',
              'table': 'ProductDetail'
            }
          }
        },
        'category' : {
          'label' : 'Category',
          'filter' : 'category',
          'table' : 'RevenueByCategory',
          'clickableColumn':'categoryName',
          'subFilter' : {
            'label' : 'Level-1 Categories',
            'filter' : 'l1',
            'clickableColumn':'categoryName',
            'subFilter' : {
              'label' : 'Level-2 Categories',
              'filter' : 'l2',
              'clickableColumn':'categoryName',
              'subFilter' : {
                'label' : 'Level-3 Categories',
                'filter' : 'l3',
                'table' : 'RevenueByProduct',
                'clickableColumn':'productId',
                'subFilter' : {
                  'label' : 'Product Details',
                  'filter':'product',
                  'table': 'ProductDetail'
                }
              }
            }
          }
        },
        'source' : {
          'label' : 'Source',
          'filter' : 'source',
          'table' : 'RevenueBySource',
          'clickableColumn':'sourceName',
          'subFilter' : {
            'label' : 'Source',
            'filter' : 'source',
            'table' : 'RevenueByProduct',
            'clickableColumn':'productId',
            'subFilter' : {
              'label' : 'Product Details',
              'filter':'product',
              'table': 'ProductDetail'
            }
          }
        },
        'coupons' : {
          'label' : 'Coupons',
          'filter' : 'coupons',
          'table' : 'RevenueByCoupons'
        },
        'products' : {
          'table' : 'RevenueByProduct',
          'label' : 'Products',
          'filter' : 'product',
          'clickableColumn':'productId',
          'subFilter' : {
            'label' : 'Product Details',
            'filter':'product',
            'table': 'ProductDetail'
          }
        },
        'browsers' : {
          'table' : 'RevenueByBrowser',
          'label' : 'Browsers',
          'filter' : 'browser'
        },
        'devices' : {
          'table' : 'RevenueByDevice',
          'label' : 'Devices',
          'filter' : 'device'
        },
        'location' : {
          'table' : 'RevenueByRegion',
          'label' : 'Location',
          'filter' : 'country',
          'subFilter' : {
            'label' : 'Countries',
            'filter' : 'country',
            'subFilter' : {
              'label' : 'States',
              'filter' : 'state',
              'subFilter' : {
                'label' : 'City',
                'filter' : 'city',
                'subFilter' : {
                  'label' : 'Products',
                  'filter' : 'product',
                  'table' : 'RevenueByProduct',
                  'clickableColumn':'productId',
                  'subFilter' : {
                    'label' : 'Product Details',
                    'filter':'product',
                    'table': 'ProductDetail'
                  }
                }
              }
            }
          }
        }
      },
      'funnelOrder':['HOME','PLP','PDP','CART','CHECKOUT LOGIN']
    });
});
