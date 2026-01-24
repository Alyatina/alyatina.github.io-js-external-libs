// _.sumBy 
const products = [
  { name: 'Headphones', cost: 4500 },
  { name: 'Laptop', cost: 40000 },
  { name: 'Smart Watch', cost: 7000 }
];
const totalCosts = _.sumBy (products, product => { 
  return product.cost;
});
console.log(`Total product Costs: $${totalCosts}`); // Total product Costs: $51500

// _.get
let profile = {
  firstName: 'Alex',
  lastName: 'Brown',
  projects: [
    {
      name: 'Website Redesign',
      details: {
        city: 'London'
      }
    }
  ]
};
_.get(profile, 'projects[0].details.city');

// _.groupBy
let users = [
    {
        id: '1',
        firstName: 'Alice',
        work:{
            name: 'DesignCo',
            country: {
                name: 'USA'
            }
        },
        age: 28
    },
    {
        id: '2',
        firstName: 'Bob',
        age: 28,
        work:{
            name: 'TechHub',
            country: {
                name: 'USA'
            }
        },
    },
    {
        id: '3',
        firstName: 'Charlie',
        age: 35,
        work:{
            name: 'InnovateX',
            country: {
                name: 'Canada'
            }
        },
    }
];

_.groupBy(users, (x) => x.age)
/*
{
  '28': [
    { id: '1', firstName: 'Alice', work: [Object], age: 28 },
    { id: '2', firstName: 'Bob', work: [Object], age: 28 }
  ],
  '35': [
    { id: '3', firstName: 'Charlie', work: [Object], age: 35 }
  ]
}
*/

// _.head
let userIds = [10, 20, 30, 40, 50];

let firstUserIdNative = userIds[0] ? userIds[0] : undefined;
console.log(firstUserIdNative); // 10

let firstUserId = _.head(userIds);
console.log(firstUserId); // 10

/*
Результат:
10
10
*/

// .deepClone
let laptop = [
    {
        model: 'Apple',
        year: '2021',
        cheap: {
            model: 'M1', 
        },
    }
]
let clonedLaptop = _.cloneDeep(laptop);

// .uniqBy
let posts = [
  { id: "1abc", title: "First blog post", content: "..." },
  { id: "1abc", title: "First blog post", content: "..." },
  { id: "2abc", title: "Second blog post", content: "..." },
  { id: "34abc", title: "The blog post we want", content: "..." }
];

// Используя lodash
posts = _.uniqBy(posts, "id");

console.log(posts);
/*
[
  { id: '1abc', title: 'First blog post', content: '...' },
  { id: '2abc', title: 'Second blog post', content: '...' },
  { id: '34abc', title: 'The blog post we want', content: '...' }
]
*/

// .isEmpty
var comments = [];
let resultNative = comments?.length > 0;
console.log(resultNative); // false

var comments = [];
let result = _.isEmpty(comments);

var comments = null;
let resultNull = _.isEmpty(comments);


// _.sortBy
var articles = [
    { id: "a1", title: "React Basics", views: 120 },
    { id: "a2", title: "JavaScript Guide", views: 300 },
    { id: "a3", title: "CSS Tricks", views: 200 },
    { id: "a4", title: "Node.js Intro", views: 150 }
];

let sortedArticles = _.sortBy(articles, x => x.title);
console.log(sortedArticles);
/*
[
  { id: 'a3', title: 'CSS Tricks', views: 200 },
  { id: 'a2', title: 'JavaScript Guide', views: 300 },
  { id: 'a4', title: 'Node.js Intro', views: 150 },
  { id: 'a1', title: 'React Basics', views: 120 }
]
*/


// _.orderBy
const developers = [
  { name: 'Anna', experience: 5 },
  { name: 'Oleh', experience: 2 },
  { name: 'Anna', experience: 8 },
  { name: 'Oleh', experience: 4 }
];

console.log(_.orderBy(developers, ['name'], ['desc']));


// _.isEqual
let movieA = {
    title: 'Inception',
    year: 2010
};

let movieB = {
    title: 'Inception',
    year: 2010
};

let compareNative = movieA == movieB;
console.log(compareNative);

let compareLodash = _.isEqual(movieA, movieB);
console.log(compareLodash);