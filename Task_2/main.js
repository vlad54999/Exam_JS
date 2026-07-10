// Для index.html
// отримати масив об'єктів з endpoint`а https://jsonplaceholder.typicode.com/users
// 2 Вивести id,name всіх user в index.html. Окремий блок для кожного user.
// 3 Додати кожному блоку кнопку/посилання , при кліку на яку відбувається перехід  на сторінку user-details.html, котра має детальну інфорацію про об'єкт на який клікнули

const usersContainer = document.getElementById('users');

if (usersContainer) {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(users => {
            users.forEach((user) => {
                const userBlock = document.createElement('div');
                userBlock.classList.add('user-block');
                userBlock.innerHTML = `
                    <div>
                        <p><strong>User ID:</strong> ${user.id}</p>
                        <p><strong>User Name:</strong> ${user.name}</p>
                    </div>
                    <a class="user-btn" href="user-details.html?id=${user.id}">Детальніше про ${user.name}</a>    
                `;
                usersContainer.appendChild(userBlock);
            });
        });
}


// Для user-details.html:
//4 Вивести всю, без виключення, інформацію про об'єкт user на який клікнули
// 5 Додати кнопку "post of current user", при кліку на яку, з'являються title всіх постів поточного юзера
// (для получения постов используйте эндпоинт https://jsonplaceholder.typicode.com/users/USER_ID/posts)
// 6 Каждому посту додати кнопку/посилання, при кліку на яку відбувається перехід на сторінку post-details.html, котра має детальну інфу про поточний пост.

const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id');
const userInfoContainer = document.getElementById('user-info');

if (userInfoContainer && userId) {
    function addUserInfo(obj) {
        let ul = '<ul>';

        for (const key in obj) {
            if (typeof obj[key] === 'object' && obj[key] !== null) {
                ul += `<li><strong>${key}:</strong> ${addUserInfo(obj[key])}</li>`;
            } else {
                ul += `<li><strong>${key}:</strong> ${obj[key]}</li>`;
            }
        }
        ul += '</ul>';
        return ul;
    }


    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(res => res.json())
        .then(user => {
            userInfoContainer.innerHTML = addUserInfo(user);
        })
        .catch(err => {
            userInfoContainer.innerHTML = 'Помилка завантаження даних користувача.';
            console.error(err);
        });


    const loadPostsBtn = document.getElementById('load-posts-btn');
    if (loadPostsBtn) {
        loadPostsBtn.onclick = function() {
            fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
                .then(res => res.json())
                .then(posts => {
                    const postsContainer = document.getElementById('posts');
                    postsContainer.innerHTML = '';

                    posts.forEach(post => {
                        const postBlock = document.createElement('div');
                        postBlock.className = 'post-block';
                        postBlock.innerHTML = `
                            <h4>${post.title}</h4>
                            <a class="post-btn" href="post-details.html?id=${post.id}">Деталі поста</a>
                        `;
                        postsContainer.appendChild(postBlock);
                    });
                })
                .catch(err => console.error('Помилка завантаження постів:', err));
        };
    }
}


// Для post-details.html:
// 7 Вивести всю, без виключення, інформацію про об'єкт post на який клікнули .
// 8 Нижчє інформаці про пост, вивести всі коментарі поточного поста (ендпоінт  - https://jsonplaceholder.typicode.com/posts/POST_ID/comments)

const urlParamsPost = new URLSearchParams(window.location.search);
const postId = urlParamsPost.get('id');

const postContainer = document.getElementById('post-details');
const commentsContainer = document.getElementById('comments-container');


fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(res => res.json())
    .then(post => {
        postContainer.innerHTML = `
                    <h3><strong>User ID:</strong> ${post.userId}</h3>
                    <h3><strong>ID поста:</strong> ${post.id}</h3>
                    <p><strong>Title:</strong> ${post.title}</p>
                    <p><strong>Body:</strong> ${post.body}</p>
                `;
    })
    .catch(err => postContainer.innerHTML = 'Помилка завантаження поста.');


fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
    .then(res => res.json())
    .then(comments => {
        comments.forEach(comment => {
            const commentBlock = document.createElement('div');
            commentBlock.className = 'comment-block';
            commentBlock.innerHTML = `
                        <strong>${comment.name}</strong>
                        <div class="comment-email">${comment.email}</div>
                        <p>${comment.body}</p>
                    `;
            commentsContainer.appendChild(commentBlock);
        });
    })
    .catch(err => commentsContainer.innerHTML = 'Помилка завантаження коментарів.');

