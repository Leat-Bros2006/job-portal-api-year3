FROM php:8.2-apache

# ដំឡើង CA Certificates (សម្រាប់ភ្ជាប់ SSL ទៅ TiDB Cloud) និង PDO MySQL
RUN apt-get update && apt-get install -y ca-certificates \
    && docker-php-ext-install pdo pdo_mysql \
    && a2enmod rewrite \
    && sed -i '/<Directory \/var\/www\/>/,/<\/Directory>/ s/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf \
    && printf "upload_max_filesize=10M\npost_max_size=12M\n" > /usr/local/etc/php/conf.d/uploads.ini \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /var/www/html
COPY . /var/www/html/

# បង្កើត Folder រក្សាទុក CV និងផ្តល់សិទ្ធិឱ្យ Apache សរសេរ File បាន
RUN mkdir -p /var/www/html/uploads/cvs \
    && chown -R www-data:www-data /var/www/html/uploads

EXPOSE 80

# កំណត់ Port ស្វ័យប្រវត្តិតាម Render
CMD sh -c 'sed -i "s/Listen 80/Listen ${PORT:-80}/g" /etc/apache2/ports.conf && sed -i "s/:80/:${PORT:-80}/g" /etc/apache2/sites-available/000-default.conf && apache2-foreground'