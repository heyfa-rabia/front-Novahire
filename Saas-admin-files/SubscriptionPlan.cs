using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Domain.Entities
{
    /// <summary>
    /// Plan d'abonnement pour les sociétés
    /// </summary>
    public class SubscriptionPlan
    {
        public Guid Id { get; set; }

        /// <summary>
        /// Nom du plan (Free, Starter, Professional, Enterprise)
        /// </summary>
        public required string Name { get; set; } // Use required for mandatory properties

        /// <summary>
        /// Description du plan
        /// </summary>
        public string? Description { get; set; } // Make nullable for optional properties

        /// <summary>
        /// Prix mensuel
        /// </summary>
        public decimal MonthlyPrice { get; set; }

        /// <summary>
        /// Prix annuel
        /// </summary>
        public decimal AnnualPrice { get; set; }

        /// <summary>
        /// Nombre maximum d'utilisateurs
        /// </summary>
        public int MaxUsers { get; set; }

        /// <summary>
        /// Nombre maximum d'offres d'emploi
        /// </summary>
        public int MaxJobOffers { get; set; }

        /// <summary>
        /// Fonctionnalités incluses (stockées en JSON)
        /// </summary>
        public string Features { get; set; } = "[]"; // Initialize with default value

        /// <summary>
        /// Si le plan est actif
        /// </summary>
        public bool IsActive { get; set; } = true;

        /// <summary>
        /// Date de création
        /// </summary>
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Plans prédéfinis statiques
        [JsonIgnore] // Ignore these when serializing to database
        public static SubscriptionPlan Free => new SubscriptionPlan
        {
            Id = Guid.Parse("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"),
            Name = "Free",
            Description = "Plan gratuit pour découvrir la plateforme",
            MonthlyPrice = 0,
            AnnualPrice = 0,
            MaxUsers = 5,
            MaxJobOffers = 3,
            Features = "[\"Offres d'emploi basiques\", \"Candidatures illimitées\", \"Support email\"]"
        };

        [JsonIgnore]
        public static SubscriptionPlan Starter => new SubscriptionPlan
        {
            Id = Guid.Parse("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"),
            Name = "Starter",
            Description = "Pour les petites entreprises",
            MonthlyPrice = 49,
            AnnualPrice = 499,
            MaxUsers = 10,
            MaxJobOffers = 10,
            Features = "[\"Tout du plan Free\", \"Branding personnalisé\", \"Analyses basiques\", \"Support prioritaire\"]"
        };

        [JsonIgnore]
        public static SubscriptionPlan Professional => new SubscriptionPlan
        {
            Id = Guid.Parse("cccccccc-cccc-cccc-cccc-cccccccccccc"),
            Name = "Professional",
            Description = "Pour les entreprises en croissance",
            MonthlyPrice = 99,
            AnnualPrice = 999,
            MaxUsers = 25,
            MaxJobOffers = 25,
            Features = "[\"Tout du plan Starter\", \"IA Scoring des candidats\", \"API Access\", \"Multi-utilisateurs avancé\", \"Support téléphonique\"]"
        };

        [JsonIgnore]
        public static SubscriptionPlan Enterprise => new SubscriptionPlan
        {
            Id = Guid.Parse("dddddddd-dddd-dddd-dddd-dddddddddddd"),
            Name = "Enterprise",
            Description = "Solution sur mesure pour grandes entreprises",
            MonthlyPrice = 299,
            AnnualPrice = 2999,
            MaxUsers = 100,
            MaxJobOffers = 100,
            Features = "[\"Tout du plan Professional\", \"SSO\", \"Audit logs\", \"SLA garantie\", \"Compte dédié\", \"Formation\"]"
        };
    }
}