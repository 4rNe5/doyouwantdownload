'use client';

import { useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
    useEffect(() => {
        // 이미지 URL 배열
        const imageUrls = [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsR-Fqn-6BfTicq9VUzX42gcwu4Z09P5gIEw&s',
            'https://i.pinimg.com/474x/dd/f0/0e/ddf00e5d23d1708bae037d7eacdd7cf4.jpg',
            'https://image.zeta-ai.io/profile-image/220fef17-2b09-4828-9c9f-a256a037f452/01f84e1d-7a10-4e02-b3f1-17b12fd9c6d2.png?w=3840&q=90&f=webp'
        ];

        const bouncingImages: Array<{
            element: HTMLImageElement;
            x: number;
            y: number;
            velocityX: number;
            velocityY: number;
            rotation: number;
            rotationSpeed: number;
        }> = [];

        function createBouncingImage(url: string) {
            const img = document.createElement('img');
            img.src = url;
            img.className = styles.bouncingImage;
            document.body.appendChild(img);

            const imageData = {
                element: img,
                x: Math.random() * (window.innerWidth - 150),
                y: Math.random() * (window.innerHeight - 150),
                velocityX: (Math.random() - 0.5) * 4,
                velocityY: (Math.random() - 0.5) * 4,
                rotation: 0,
                rotationSpeed: (Math.random() - 0.5) * 5
            };

            img.style.left = imageData.x + 'px';
            img.style.top = imageData.y + 'px';

            bouncingImages.push(imageData);
        }

        imageUrls.forEach((url) => {
            createBouncingImage(url);
            setTimeout(() => createBouncingImage(url), 500);
        });

        let animationFrameId: number;
        function animate() {
            bouncingImages.forEach(img => {
                img.x += img.velocityX;
                img.y += img.velocityY;
                img.rotation += img.rotationSpeed;

                if (img.x <= 0 || img.x >= window.innerWidth - 150) {
                    img.velocityX *= -1;
                    img.x = Math.max(0, Math.min(img.x, window.innerWidth - 150));
                }

                if (img.y <= 0 || img.y >= window.innerHeight - 150) {
                    img.velocityY *= -1;
                    img.y = Math.max(0, Math.min(img.y, window.innerHeight - 150));
                }

                img.element.style.left = img.x + 'px';
                img.element.style.top = img.y + 'px';
                img.element.style.transform = `rotate(${img.rotation}deg)`;
            });

            animationFrameId = requestAnimationFrame(animate);
        }

        animate();

        const handleResize = () => {
            bouncingImages.forEach(img => {
                img.x = Math.min(img.x, window.innerWidth - 150);
                img.y = Math.min(img.y, window.innerHeight - 150);
            });
        };

        const handleClick = (e: MouseEvent) => {
            const effect = document.createElement('div');
            effect.className = styles.clickEffect;
            effect.style.left = e.clientX + 'px';
            effect.style.top = e.clientY + 'px';
            document.body.appendChild(effect);

            setTimeout(() => {
                effect.remove();
            }, 600);
        };

        function createParticle() {
            const particles = ['⭐', '💎', '🎈', '🎨', '🎭', '🎪'];
            const particle = document.createElement('div');
            particle.className = styles.particle;
            particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
            particle.style.left = Math.random() * 100 + '%';
            particle.style.fontSize = Math.random() * 20 + 20 + 'px';
            particle.style.animationDuration = Math.random() * 5 + 10 + 's';
            document.body.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 15000);
        }

        const particleInterval = setInterval(createParticle, 3000);

        window.addEventListener('resize', handleResize);
        document.addEventListener('click', handleClick);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('click', handleClick);
            clearInterval(particleInterval);
            bouncingImages.forEach(img => img.element.remove());
        };
    }, []);

    return (
        <>
            <div className={styles.floatingEmoji + ' ' + styles.emoji1}>🎉</div>
            <div className={styles.floatingEmoji + ' ' + styles.emoji2}>🚀</div>
            <div className={styles.floatingEmoji + ' ' + styles.emoji3}>💫</div>
            <div className={styles.floatingEmoji + ' ' + styles.emoji4}>✨</div>
            <div className={styles.floatingEmoji + ' ' + styles.emoji5}>🌟</div>

            <div className={styles.mainContainer}>
                <div className={styles.titleSection}>
                    <h1 className={styles.title}>🎊 여기 자료가 있습니다 🎊</h1>
                    <p className={styles.subtitle}>⁉️⁉️누구를 고르시겠습니까 ⁉️⁉️</p>
                </div>

                <div className={styles.cardsContainer}>
                    <div className={styles.downloadCard}>
                        <div className={styles.fileIcon}>
                            <img
                                src="https://sdmntpraustraliaeast.oaiusercontent.com/files/00000000-b540-61fa-b4f9-25c75eea2c39/raw?se=2025-09-30T03%3A17%3A26Z&sp=r&sv=2024-08-04&sr=b&scid=cca5da26-e12d-5bd6-8057-63db7c8bfdb7&skoid=8cb40e9f-389f-4cf6-afaa-e5bd4c7fd98c&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-29T23%3A23%3A48Z&ske=2025-09-30T23%3A23%3A48Z&sks=b&skv=2024-08-04&sig=PiEeL0j42PTX4gFr6kdDelYbLDoOdU1w8A0lhNkvTgc%3D"
                                alt="PDF Icon"
                                className={styles.iconImage}
                            />
                        </div>
                        <h1 className={styles.fileTitle}>포트폴리오</h1>
                        <a
                            href="https://drive.google.com/file/d/15VrOhbqwNiyvhyf68G4NP6ixlC2svSkb/view?usp=sharing"
                            className={styles.downloadBtn}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            ▶️ ㅠㅗ트폴리오를 믿기 ◀️
                        </a>
                    </div>

                    <div className={styles.downloadCard}>
                        <div className={styles.fileIcon}>
                            <img
                                src="https://sdmntpraustraliaeast.oaiusercontent.com/files/00000000-71e8-61fa-b644-3f3a15fcdc00/raw?se=2025-09-30T03%3A11%3A48Z&sp=r&sv=2024-08-04&sr=b&scid=aff43a15-3174-54d0-9445-81bc95b3c8ad&skoid=8cb40e9f-389f-4cf6-afaa-e5bd4c7fd98c&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-29T23%3A23%3A52Z&ske=2025-09-30T23%3A23%3A52Z&sks=b&skv=2024-08-04&sig=IJ/jKNF/zIrxF4kCiVXJhFCUuGo1y2UntRH4EH6QyMg%3D"
                                alt="PPT Icon"
                                className={styles.iconImage}
                            />
                        </div>
                        <h1 className={styles.fileTitle}>피-피티</h1>
                        <a
                            href="https://docs.google.com/presentation/d/1JFKFpsRfokbOU2ve6BzHSUv3O0He3RDb/edit?usp=sharing&ouid=118337309530234936334&rtpof=true&sd=true"
                            className={styles.downloadBtn}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                           ▶️ ㅠㅣㅠㅣ티를 믿기 ◀️
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}